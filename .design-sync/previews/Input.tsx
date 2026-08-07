import React from 'react'
import { Input } from 'rxjs-ds'

export const States = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24 }}>
    <Input label="Search operators" placeholder="e.g. map, filter, switchMap" />
    <Input label="Email" type="email" placeholder="you@example.com" required />
    <Input label="Invalid input" placeholder="Enter value" error="This field is required" />
    <Input label="Disabled" placeholder="Not editable" disabled />
    <Input label="With helper" placeholder="Enter GitHub username" helper="We'll link to your profile" />
  </div>
)
