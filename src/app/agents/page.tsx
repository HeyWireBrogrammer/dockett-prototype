'use client';

import { useState } from 'react';
import { agents } from '@/data/agents';
import { AgentListItem } from '@/components/agents/AgentListItem';
import { AgentDetail } from '@/components/agents/AgentDetail';
import { TopBar } from '@/components/shell/TopBar';
import { SearchBox } from '@/components/shared/SearchBox';
import { FilterChip } from '@/components/shared/FilterChip';
import styles from './agents.module.css';

export default function AgentsPage() {
  const [selectedId, setSelectedId] = useState(agents[0].id);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = agents.filter((a) => {
    const matchesSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.platformLabel.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selected = agents.find((a) => a.id === selectedId);

  return (
    <>
      <TopBar title="Agent Inventory" subtitle={`${agents.length} agents`} />
      <div className={styles.layout}>
        <div className={styles.listPanel}>
          <div className={styles.listSearch}>
            <SearchBox placeholder="Search agents..." onSearch={setSearch} />
          </div>
          <div className={styles.listFilters}>
            <FilterChip label="All" active={statusFilter === 'all'} onClick={() => setStatusFilter('all')} />
            <FilterChip label="Active" active={statusFilter === 'active'} color="var(--accent-green)" onClick={() => setStatusFilter('active')} />
            <FilterChip label="Warning" active={statusFilter === 'warning'} color="var(--accent-amber)" onClick={() => setStatusFilter('warning')} />
            <FilterChip label="Suspended" active={statusFilter === 'suspended'} color="var(--accent-red)" onClick={() => setStatusFilter('suspended')} />
          </div>
          <div className={styles.listItems}>
            {filtered.map((agent) => (
              <AgentListItem
                key={agent.id}
                agent={agent}
                isSelected={selectedId === agent.id}
                onClick={() => setSelectedId(agent.id)}
              />
            ))}
            {filtered.length === 0 && (
              <div className={styles.emptyList}>No agents match your filters.</div>
            )}
          </div>
        </div>
        <div className={styles.detailPanel}>
          {selected ? (
            <AgentDetail agent={selected} />
          ) : (
            <div className={styles.emptyDetail}>Select an agent to view details.</div>
          )}
        </div>
      </div>
    </>
  );
}
