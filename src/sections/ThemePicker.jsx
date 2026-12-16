import React from 'react';
import { groups } from '../themes.js';

// Floating template selector, grouped Hindu / Muslim / Christian.
// Remove it (or hide it behind ?admin=1) before sending the invite to guests.
export default function ThemePicker({ themes, value, onChange }) {
  return (
    <div className="theme-picker">
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label="Template">
        {groups.map((g) => (
          <optgroup key={g} label={g}>
            {themes
              .filter((t) => t.scene.group === g)
              .map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} — {t.audience}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}
