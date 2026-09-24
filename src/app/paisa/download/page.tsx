import type { Metadata } from 'next';
import { Download, ShieldCheck, RefreshCw } from 'lucide-react';
import { PaisaShell } from '@/components/paisa/paisa-shell';
import { PageHero, Section, SectionHeading, IconCard } from '@/components/paisa/primitives';
import { Button } from '@/components/ui/button';
import { PAISA_EARLY_ACCESS_URL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Download — Paisa',
  description: 'Get the latest signed Paisa APK for Android, straight from the same feed the app checks for updates.',
};

// Same host tools/publish_download.sh (paisa repo) uploads to and
// UpdateChecker.kt fetches — set PAISA_LATEST_JSON_URL once the real Blob
// store host is known so a code change/redeploy is never needed for it.
const LATEST_JSON_URL =
  process.env.PAISA_LATEST_JSON_URL ??
  'https://REPLACE_WITH_BLOB_PUBLIC_HOST.public.blob.vercel-storage.com/paisa/latest.json';

type LatestRelease = {
  versionCode: number;
  versionName: string;
  url: string;
  notes?: string;
  apkUrl: string;
};

async function getLatestRelease(): Promise<LatestRelease | null> {
  try {
    const res = await fetch(LATEST_JSON_URL, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof data.versionCode !== 'number' || typeof data.versionName !== 'string') return null;
    // latest.json's own "url" points at this download page, not the APK, so the
    // APK itself lives one path segment over in the same Blob prefix.
    const apkUrl = new URL('Paisa-' + data.versionName + '.apk', LATEST_JSON_URL).toString();
    return { ...data, apkUrl };
  } catch {
    return null;
  }
}

export default async function PaisaDownloadPage() {
  const release = await getLatestRelease();

  return (
    <PaisaShell cta={false}>
      <PageHero pill={'Android · direct download'} title={'Get Paisa for Android'}>
        {release
          ? `Version ${release.versionName}, signed with the same release key every time — install it in place over any earlier version.`
          : 'Signed builds distributed directly, outside the Play Store, for anyone testing Paisa early.'}
      </PageHero>

      <Section className={'max-w-2xl'}>
        {release ? (
          <div className={'flex flex-col items-center gap-4 text-center'}>
            <Button asChild size={'lg'}>
              <a href={release.apkUrl}>
                <Download className={'h-4 w-4 mr-2'} />
                Download Paisa {release.versionName}
              </a>
            </Button>
            {release.notes && <p className={'max-w-lg text-sm leading-6 text-muted-foreground'}>{release.notes}</p>}
            <p className={'text-xs text-muted-foreground'}>
              You&apos;ll need to allow installs from this source once — Android shows that prompt automatically.
            </p>
          </div>
        ) : (
          <div className={'text-center'}>
            <p className={'text-sm text-muted-foreground'}>
              The latest build isn&apos;t available right now. Leave your email for{' '}
              <a className={'text-primary hover:text-foreground'} href={PAISA_EARLY_ACCESS_URL}>
                early access
              </a>{' '}
              instead, or check back shortly.
            </p>
          </div>
        )}
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading eyebrow={'Why this is safe'} title={'Not a random APK link'} />
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6'}>
          <IconCard icon={<ShieldCheck className={'h-5 w-5'} />} title={'Signed with one key, always'}>
            Every build here is signed with Paisa&apos;s own release key — never the shared Android debug key. That key
            never changes between versions, so each install is a real update, not a fresh app.
          </IconCard>
          <IconCard icon={<RefreshCw className={'h-5 w-5'} />} title={'What the app checks against'}>
            Paisa&apos;s own in-app update checker reads the exact same feed this page does — if a newer version is
            here, the app tells you.
          </IconCard>
        </div>
      </Section>
    </PaisaShell>
  );
}
