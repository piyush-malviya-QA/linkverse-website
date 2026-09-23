import React from 'react'
import { Laptop, Moon, Sun } from 'lucide-react'
import type { Collection } from '../../../types/interfaces'
import type { Prefs } from '../../lib/prefs'
import type { ThemePref } from '../../../shared/theme'
import { Switch } from '../ui/Switch'
import { Field } from '../ui/Input'
import { SegmentedControl } from '../ui/SegmentedControl'

// Web-owned. The extension's version also has toolbar-badge, quick-save and
// browser-shortcut settings; none of those exist on the website.
interface Props {
  prefs: Prefs
  setPrefs: (p: Partial<Prefs>) => void
  theme: ThemePref
  onTheme: (t: ThemePref) => void
  collections: Collection[]
  onCreateCollection: (name: string) => Promise<Collection>
}

export function GeneralSettings({ prefs, setPrefs, theme, onTheme }: Props) {
  return (
    <div className="flex flex-col gap-5">
      <Field label="Appearance">
        <SegmentedControl<ThemePref>
          label="Theme"
          fill
          value={theme}
          onChange={onTheme}
          options={[
            { value: 'system', label: 'System', icon: <Laptop size={13} /> },
            { value: 'light', label: 'Light', icon: <Sun size={13} /> },
            { value: 'dark', label: 'Dark', icon: <Moon size={13} /> },
          ]}
        />
      </Field>

      <div className="flex flex-col divide-y divide-line -my-1">
        <Switch
          label="Compact rows"
          description="Denser list with one-line titles."
          checked={prefs.density === 'compact'}
          onChange={v => setPrefs({ density: v ? 'compact' : 'comfortable' })}
        />
      </div>
    </div>
  )
}
