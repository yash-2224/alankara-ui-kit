"use client";

import React, { useState } from 'react';
import { Database, Grid2X2, Plus, Shield, Upload, User } from 'lucide-react';
import {
  BentoCard,
  BentoInner,
  BentoRow,
  CopyButton,
  DataTable,
  DissolvingAvatar,
  DonutMetricRing,
  KitButton,
  KpiTile,
  RotaryImageCropper,
  SegmentedTabs,
  SlideOverDrawer,
  StarckHubShell,
  StarckInput,
  StarckSelect,
  StarckSwitch,
  StatusPill,
  ToastStack,
  type DataColumn,
  type HubNavItem,
  type ToastItem,
} from '../components';

interface ExampleRecord {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  status: 'Active' | 'Review';
}

const SAMPLE_NAV: HubNavItem[] = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'data', label: 'Data', icon: Database },
  { id: 'apps', label: 'Apps', icon: Grid2X2 },
];

export function StarckHubExample({
  records = [],
}: {
  records?: ExampleRecord[];
}) {
  const [activeNav, setActiveNav] = useState('overview');
  const [subTab, setSubTab] = useState('general');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [selectedRow, setSelectedRow] = useState<ExampleRecord | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [region, setRegion] = useState('in');
  const [name, setName] = useState('');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = (message: string, tone: ToastItem['tone'] = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const columns: DataColumn<ExampleRecord>[] = [
    { key: 'name', header: 'Name', widthClass: 'w-[36%]', render: (r) => r.name },
    { key: 'category', header: 'Category', widthClass: 'w-[22%]', render: (r) => r.category },
    { key: 'updated', header: 'Updated', widthClass: 'w-[24%]', render: (r) => r.updatedAt },
    {
      key: 'status',
      header: 'Status',
      align: 'right',
      widthClass: 'w-[18%]',
      render: (r) => (
        <StatusPill label={r.status} tone={r.status === 'Active' ? 'success' : 'warning'} />
      ),
    },
  ];

  return (
    <StarckHubShell
      brandName="Starck Workspace"
      navItems={SAMPLE_NAV}
      activeNavId={activeNav}
      onSelectNav={setActiveNav}
      pageTitle={SAMPLE_NAV.find((n) => n.id === activeNav)?.label || 'Overview'}
      headerKpis={[
        { id: 'records', label: 'Records', value: records.length },
        { id: 'score', label: 'Health', value: '98%' },
      ]}
      primaryAction={{
        label: 'New Record',
        icon: <Plus className="h-4 w-4" strokeWidth={1.75} />,
        onClick: () => pushToast('Ready for action.', 'success'),
      }}
      user={{
        displayName: 'Workspace User',
        email: 'user@example.com',
        avatarUrl,
      }}
      onSignOut={() => pushToast('Signed out.', 'info')}
    >
      <div className="pb-2">
        <SegmentedTabs
          activeId={subTab}
          onChange={setSubTab}
          tabs={[
            { id: 'general', label: 'General' },
            { id: 'records', label: 'Records' },
          ]}
        />
      </div>

      {subTab === 'general' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <KpiTile label="Completion" value="100%" status="Ready" tone="success" />
            <KpiTile label="Records" value={records.length} status="Synced" tone="neutral" />
            <DonutMetricRing percent={92} label="System Health" caption="All checks passing" />
          </div>

          <BentoCard
            title="Profile & Settings"
            action={
              <KitButton variant="primary" onClick={() => pushToast('Saved.', 'success')}>
                Save Changes
              </KitButton>
            }
          >
            <BentoInner className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
              <BentoRow
                label="Avatar"
                control={
                  <div className="flex items-center gap-3">
                    <DissolvingAvatar displayName="Workspace User" avatarUrl={avatarUrl} size="md" />
                    <label className="starck-glass-clear inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[12.5px] font-medium">
                      <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const f = e.target.files?.[0] ?? null;
                          e.target.value = '';
                          if (f) setCropFile(f);
                        }}
                      />
                    </label>
                  </div>
                }
              />
              <BentoRow
                label="Display name"
                control={
                  <StarckInput
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="sm:w-64"
                  />
                }
              />
              <BentoRow
                label="Region"
                control={
                  <StarckSelect
                    value={region}
                    onChange={setRegion}
                    options={[
                      { value: 'in', label: 'India' },
                      { value: 'us', label: 'United States' },
                    ]}
                    className="sm:w-64"
                  />
                }
              />
              <BentoRow
                label="Protection"
                control={<StarckSwitch checked={enabled} onCheckedChange={setEnabled} />}
              />
              <BentoRow
                label="Identifier"
                control={<CopyButton value="usr_01928374" />}
              />
            </BentoInner>
          </BentoCard>
        </div>
      ) : (
        <DataTable columns={columns} rows={records} onRowClick={setSelectedRow} />
      )}

      <SlideOverDrawer
        open={Boolean(selectedRow)}
        title={selectedRow?.name || 'Details'}
        subtitle={selectedRow?.updatedAt}
        onClose={() => setSelectedRow(null)}
      >
        {selectedRow && (
          <BentoInner className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            <BentoRow label="Category" control={<span>{selectedRow.category}</span>} />
            <BentoRow label="Status" control={<StatusPill label={selectedRow.status} />} />
          </BentoInner>
        )}
      </SlideOverDrawer>

      <RotaryImageCropper
        file={cropFile}
        onClose={() => setCropFile(null)}
        onConfirm={(cropped) => {
          setCropFile(null);
          setAvatarUrl(URL.createObjectURL(cropped));
          pushToast('Photo updated.', 'success');
        }}
      />

      <ToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </StarckHubShell>
  );
}
