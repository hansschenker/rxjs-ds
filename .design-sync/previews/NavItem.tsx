import React from 'react'
import { NavItem } from 'rxjs-ds'

export const Sidebar = () => (
  <div style={{ width: 220, padding: '12px 0', background: '#fff', border: '1px solid #e0e0e0', borderRadius: 8 }}>
    <NavItem label="Guide" depth={0} active />
    <NavItem label="Overview" depth={1} />
    <NavItem label="Installation" depth={1} />
    <NavItem label="Operators" depth={0} hasChildren expanded />
    <NavItem label="Transformation" depth={1} active={false} hasChildren />
    <NavItem label="map" depth={2} />
    <NavItem label="switchMap" depth={2} active />
    <NavItem label="mergeMap" depth={2} />
    <NavItem label="API Reference" depth={0} hasChildren />
    <NavItem label="Observable" depth={1} />
  </div>
)
