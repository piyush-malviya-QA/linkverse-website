import {
  CustomerCreatedEvent,
  CustomerUpdatedEvent,
  EventEntity,
  EventName,
  SubscriptionCanceledEvent,
  SubscriptionCreatedEvent,
  SubscriptionUpdatedEvent,
  TransactionCompletedEvent,
} from '@paddle/paddle-node-sdk';
import { createClient } from '@/utils/supabase/server-internal';
import { getPaddleInstance } from '@/utils/paddle/get-paddle-instance';

const FOREIGN_KEY_VIOLATION = '23503';

export class ProcessWebhook {
  async processEvent(eventData: EventEntity) {
    switch (eventData.eventType) {
      case EventName.SubscriptionCreated:
      case EventName.SubscriptionUpdated:
      case EventName.SubscriptionCanceled:
        await this.updateSubscriptionData(eventData);
        break;
      case EventName.CustomerCreated:
      case EventName.CustomerUpdated:
        await this.updateCustomerData(eventData);
        break;
      case EventName.TransactionCompleted:
        await this.confirmTransaction(eventData);
        break;
    }
  }

  private async updateSubscriptionData(
    eventData: SubscriptionCreatedEvent | SubscriptionUpdatedEvent | SubscriptionCanceledEvent,
  ) {
    const supabase = await createClient();
    const { error } = await supabase
      .from('subscriptions')
      .upsert({
        subscription_id: eventData.data.id,
        subscription_status: eventData.data.status,
        price_id: eventData.data.items[0].price?.id ?? '',
        product_id: eventData.data.items[0].price?.productId ?? '',
        scheduled_change: eventData.data.scheduledChange?.effectiveAt,
        customer_id: eventData.data.customerId,
      })
      .select();

    // delete-account removes the customer row right after canceling, so the
    // cancellation webhook has nothing to attach to. Only swallow that case:
    // an active subscription arriving before its customer.created must still
    // fail so Paddle retries it.
    if (error?.code === FOREIGN_KEY_VIOLATION && eventData.data.status === 'canceled') return;
    if (error) throw error;
  }

  private async updateCustomerData(eventData: CustomerCreatedEvent | CustomerUpdatedEvent) {
    const supabase = await createClient();
    const userId = await this.findUserIdByEmail(eventData.data.email);
    const { error } = await supabase
      .from('customers')
      .upsert({
        customer_id: eventData.data.id,
        email: eventData.data.email,
        user_id: userId,
      })
      .select();

    if (error) throw error;
  }

  // Paddle only knows the customer's email, not their Supabase auth user id,
  // so resolve it here at upsert time via a service-role-only RPC. This is
  // what lets app/extension look up "am I Pro" straight from their own JWT
  // via RLS.
  private async findUserIdByEmail(email: string): Promise<string | null> {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc('find_user_id_by_email', { p_email: email });
    if (error) return null;
    return (data as string | null) ?? null;
  }

  // transaction.completed is the actual server-confirmed "payment succeeded"
  // signal (subscription.created/updated can arrive before or after it, and
  // may race with the client's redirect to /pricing?subscribed=true). When a
  // completed transaction is tied to a subscription, re-fetch that
  // subscription from Paddle directly and upsert it, so the Supabase row is
  // guaranteed fresh by the time the confirmation banner needs to read it.
  private async confirmTransaction(eventData: TransactionCompletedEvent) {
    const subscriptionId = eventData.data.subscriptionId;
    if (!subscriptionId) return;

    const subscription = await getPaddleInstance().subscriptions.get(subscriptionId);
    const supabase = await createClient();
    const { error } = await supabase
      .from('subscriptions')
      .upsert({
        subscription_id: subscription.id,
        subscription_status: subscription.status,
        price_id: subscription.items[0]?.price?.id ?? '',
        product_id: subscription.items[0]?.price?.productId ?? '',
        scheduled_change: subscription.scheduledChange?.effectiveAt,
        customer_id: subscription.customerId,
      })
      .select();

    if (error) throw error;
  }
}
