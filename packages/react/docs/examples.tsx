// Every exported function is one live example. The docs show its source as the code to copy.
// Name: Component_short_title
import { useState } from 'react';
import {
  ActionBar, AddIcon, Alert, AppShell, ArrowBackIcon, ArrowForwardIcon, Avatar, BarChart, BarChartIcon, BookmarkIcon, Breadcrumb, Button, CalendarTodayIcon, Card, ChartLegend, Checkbox, CheckCircleIcon,
  CheckIcon, Combobox, ContentCopyIcon, CreditCardIcon, DateField, Days, DeleteIcon, Dialog, Divider, DonutChart, DownloadIcon, EditIcon, EmptyState, FilterListIcon, FolderIcon, Grid, GroupIcon, HeatMap, HomeIcon, IconButton,
  InboxIcon, InfoIcon, Input, LineChart, List, ListItem, MailIcon, Menu, MenuItem, Message, MoreVertIcon, NotificationsIcon, Page, PageHead, PersonIcon, Progress, Radio, RadioGroup, Rating, ScheduleIcon, SearchIcon, Section, SegmentedControl,
  Select, SendIcon, SettingsIcon, ShareIcon, Sidebar, Sparkline, Stat, Surface, Switch, TabBar, Table, TableFooter, Tabs, Tag, Text, Textarea, Tooltip, TopBar, Trend, WarningIcon, Toolbar, useToast, type Sort,
} from '../src';

export function Button_variants() {
  return (
    <>
      <Button>Save changes</Button>
      <Button variant="outlined">Preview</Button>
      <Button variant="text">Skip</Button>
      <Button variant="outlined" color="neutral">Cancel</Button>
      <Button color="danger">Delete project</Button>
    </>
  );
}

export function Button_icons_and_loading() {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1600);
  };
  return (
    <>
      <Button leadingIcon={<AddIcon />}>Add task</Button>
      <Button variant="outlined" trailingIcon={<ArrowForwardIcon />}>Continue</Button>
      <Button color="neutral" loading={saving} onClick={save}>Save draft</Button>
    </>
  );
}

export function IconButton_with_tooltip() {
  return (
    <>
      <Tooltip text="Copy link"><IconButton icon={<ContentCopyIcon />} aria-label="Copy link" /></Tooltip>
      <Tooltip text="Share"><IconButton variant="outlined" icon={<ShareIcon />} aria-label="Share" /></Tooltip>
      <Tooltip text="Add task"><IconButton variant="contained" color="primary" size="large" icon={<AddIcon />} aria-label="Add task" /></Tooltip>
    </>
  );
}

export function Input_with_validation() {
  const [email, setEmail] = useState('mira.example.com');
  const wrong = email !== '' && !/.+@.+\..+/.test(email);
  return (
    <Input
      label="Work email"
      type="email"
      leadingIcon={<MailIcon />}
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      status={wrong ? 'danger' : email ? 'success' : 'default'}
      helperText={wrong ? 'Add an @ and a domain, such as name@company.com' : email ? 'Looks good' : 'We send the invite here'}
    />
  );
}

export function Textarea_optional_note() {
  return <Textarea label="Note for the team" optional placeholder="What should they know?" helperText="Up to 500 characters" maxLength={500} />;
}

export function Select_with_icons() {
  return (
    <Select
      label="Notify me"
      defaultValue="daily"
      options={[
        { value: 'now', label: 'Right away', icon: <NotificationsIcon /> },
        { value: 'daily', label: 'Once a day', icon: <ScheduleIcon /> },
        { value: 'weekly', label: 'Once a week', icon: <CalendarTodayIcon /> },
        { value: 'sms', label: 'By text message (not available)', icon: <MailIcon />, disabled: true },
      ]}
    />
  );
}

export function Combobox_long_list() {
  const cities = ['Amsterdam', 'Bangkok', 'Barcelona', 'Berlin', 'Cairo', 'Cape Town', 'Dubai', 'Istanbul', 'Lisbon', 'London', 'Mumbai', 'Nairobi', 'New York', 'Paris', 'Riyadh', 'Singapore', 'Tokyo', 'Toronto'];
  return <Combobox label="City" placeholder="Type to search" helperText="Try typing “ba”" options={cities.map((c) => ({ value: c, label: c }))} />;
}

export function DateField_with_limits() {
  return <DateField label="Start date" min="2026-12-01" max="2027-12-31" helperText="Any day until the end of 2027" />;
}

export function Checkbox_select_all() {
  const all = ['Comments', 'Mentions', 'New files'];
  const [on, setOn] = useState(['Comments']);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Checkbox
        label="All updates"
        checked={on.length === all.length}
        indeterminate={on.length > 0 && on.length < all.length}
        onChange={(e) => setOn(e.target.checked ? all : [])}
      />
      {all.map((name) => (
        <Checkbox key={name} label={name} style={{ marginInlineStart: 28 }} checked={on.includes(name)} onChange={(e) => setOn(e.target.checked ? [...on, name] : on.filter((n) => n !== name))} />
      ))}
    </div>
  );
}

export function RadioGroup_as_cards() {
  return (
    <RadioGroup label="Choose a plan" defaultValue="team">
      <Card selectable padding="compact"><Radio value="solo" label={<strong>Solo</strong>} /><Text color="subtle">One person, three projects</Text></Card>
      <Card selectable padding="compact"><Radio value="team" label={<strong>Team</strong>} /><Text color="subtle">Up to ten people, no project limit</Text></Card>
    </RadioGroup>
  );
}

export function RadioGroup_in_a_row() {
  return (
    <RadioGroup label="Priority" orientation="horizontal" defaultValue="normal">
      <Radio value="low" label="Low" />
      <Radio value="normal" label="Normal" />
      <Radio value="high" label="High" />
    </RadioGroup>
  );
}

export function Switch_settings() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Switch label="Email summaries" defaultChecked />
      <Switch label="Sounds" />
      <Switch label="Beta features (ask your admin)" disabled />
    </div>
  );
}

export function SegmentedControl_filter() {
  const [range, setRange] = useState('week');
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <SegmentedControl aria-label="Range" value={range} onValueChange={setRange} items={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
      <Text variant="caption">Showing this {range}</Text>
    </div>
  );
}

export function Alert_colors() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <Alert title="Scheduled maintenance">The app is read-only on Sunday from 02:00 to 04:00.</Alert>
      <Alert color="success" title="Payment received" variant="outlined">Your receipt is on its way.</Alert>
      <Alert color="warning" title="Your trial ends in 3 days" actionLabel="Choose a plan" onAction={() => {}} />
      {open && <Alert color="danger" variant="filled" title="Upload failed" onDismiss={() => setOpen(false)}>The file is larger than 20 MB.</Alert>}
    </div>
  );
}

export function Tag_status_and_category() {
  return (
    <>
      <Tag color="success" leadingIcon={<CheckIcon />}>Approved</Tag>
      <Tag color="warning" leadingIcon={<WarningIcon />}>Needs review</Tag>
      <Tag color="violet">Design</Tag>
      <Tag color="olive">Research</Tag>
      <Tag color="coral" variant="outlined">Marketing</Tag>
      <Tag color="cobalt" variant="filled" shape="pill">New</Tag>
    </>
  );
}

export function Tag_filters() {
  const [on, setOn] = useState(['Open']);
  const toggle = (name: string) => setOn(on.includes(name) ? on.filter((n) => n !== name) : [...on, name]);
  return <>{['Open', 'In progress', 'Done'].map((name) => <Tag key={name} size="large" shape="pill" selected={on.includes(name)} onClick={() => toggle(name)}>{name}</Tag>)}</>;
}

export function Toast_with_undo() {
  const toast = useToast();
  return (
    <>
      <Button color="neutral" onClick={() => toast({ message: 'Note deleted', status: 'success', actionLabel: 'Undo', onAction: () => toast({ message: 'Note restored' }) })}>Delete note</Button>
      <Button variant="outlined" color="neutral" onClick={() => toast({ message: 'You are offline. Changes are saved on this device.', status: 'warning' })}>Go offline</Button>
    </>
  );
}

export function Progress_against_a_limit() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 360 }}>
      <div style={{ display: 'grid', gap: 4 }}><Text variant="label">Storage, 4.2 of 10 GB</Text><Progress aria-label="Storage" value={4.2} max={10} /></div>
      <div style={{ display: 'grid', gap: 4 }}><Text variant="label">Seats, 9 of 10 used</Text><Progress aria-label="Seats" value={9} max={10} color="warning" /></div>
    </div>
  );
}

export function Card_anatomy() {
  return (
    <Grid columns={2} style={{ width: '100%' }}>
      <Card title="Weekly report" description="Numbers for all active projects." actions={<><Button size="small">Open</Button><Button size="small" variant="text">Share</Button></>} />
      <Card variant="tinted" title="Tip" description="Press the arrow keys to move between tabs." />
      <Card variant="subtle"><Stat size="small" label="Open tasks" value="18" note="4 fewer than last week" noteStatus="success" /></Card>
      <Card variant="hero"><Stat label="Goal reached" value="72%" note="SAR 3,600 of 5,000" /><Progress aria-label="Goal" value={72} /></Card>
    </Grid>
  );
}

export function Card_variants() {
  return (
    <Grid columns={2} style={{ width: '100%' }}>
      <Card title="Outlined" description="The default. Use it for most cards." />
      <Card variant="raised" title="Raised" description="Floats above the page. Never inside another raised card." />
      <Card variant="subtle" title="Subtle" description="Quiet content that supports the main cards." />
      <Card variant="tinted" title="Tinted" description="A tip or a key idea." />
    </Grid>
  );
}

export function Card_hero_with_buttons() {
  return (
    <Card
      variant="hero"
      title="Your plan is ready"
      description="Use one hero card per screen, for the thing people should notice first."
      actions={<><Button>Open plan</Button><Button variant="outlined" color="neutral">Share</Button><Button variant="text">Not now</Button></>}
    />
  );
}

export function Card_status() {
  return (
    <Grid columns={2} style={{ width: '100%' }}>
      <Card status="success"><Tag color="success" leadingIcon={<CheckCircleIcon />}>Correct</Tag><Text>Saving first makes a budget easier to keep.</Text></Card>
      <Card status="danger"><Tag color="danger" leadingIcon={<WarningIcon />}>Not quite</Tag><Text>Try again: which cost comes every month?</Text></Card>
    </Grid>
  );
}

export function Card_padding() {
  return (
    <Grid columns={3} style={{ width: '100%' }}>
      <Card padding="compact" title="Compact" description="Dense lists and small screens." />
      <Card title="Default" description="Most layouts." />
      <Card padding="comfortable" title="Comfortable" description="A single card with room around it." />
    </Grid>
  );
}

export function Surface_elevations() {
  return <>{(['recessed', 'subtle', 'default', 'sm', 'md', 'lg'] as const).map((e) => <Surface key={e} elevation={e} style={{ width: 136 }}><Text variant="label">{e}</Text></Surface>)}</>;
}

export function Dialog_confirm_delete() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="outlined" color="danger" leadingIcon={<DeleteIcon />} onClick={() => setOpen(true)}>Delete project</Button>
      <Dialog
        open={open}
        onClose={close}
        size="small"
        status="danger"
        title="Delete this project?"
        footer={<><Button variant="outlined" color="neutral" onClick={close}>Keep it</Button><Button color="danger" onClick={close}>Delete project</Button></>}
      >
        All 24 files in it are removed for everyone. This cannot be undone.
      </Dialog>
    </>
  );
}

export function Dialog_with_a_form() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Invite someone</Button>
      <Dialog open={open} onClose={close} title="Invite someone" footer={<><Button variant="outlined" color="neutral" onClick={close}>Cancel</Button><Button onClick={close}>Send invite</Button></>}>
        <div style={{ display: 'grid', gap: 16, paddingTop: 8 }}>
          <Input label="Email" type="email" placeholder="name@company.com" />
          <Select label="Role" defaultValue="edit" options={[{ value: 'view', label: 'Can view' }, { value: 'edit', label: 'Can edit' }, { value: 'admin', label: 'Admin' }]} />
        </div>
      </Dialog>
    </>
  );
}

export function Menu_row_actions() {
  return (
    <Menu trigger={<IconButton variant="outlined" icon={<MoreVertIcon />} aria-label="More actions" />}>
      <MenuItem leadingIcon={<EditIcon />}>Rename</MenuItem>
      <MenuItem leadingIcon={<DownloadIcon />}>Download</MenuItem>
      <MenuItem leadingIcon={<FolderIcon />} disabled>Move to folder</MenuItem>
      <Divider />
      <MenuItem leadingIcon={<DeleteIcon />} color="danger">Delete</MenuItem>
    </Menu>
  );
}

export function Tooltip_placements() {
  return (
    <>
      {(['top', 'bottom', 'left', 'right'] as const).map((p) => (
        <Tooltip key={p} placement={p} title="Shared file" text="Everyone in the project can see it."><Button variant="outlined" color="neutral">{p}</Button></Tooltip>
      ))}
    </>
  );
}

export function TopBar_back_and_actions() {
  return <TopBar style={{ width: '100%' }} title="Project notes" leading={<IconButton size="large" icon={<ArrowBackIcon />} aria-label="Back" />} trailing={<IconButton size="large" icon={<SearchIcon />} aria-label="Search" />} />;
}

export function TabBar_main_areas() {
  const [area, setArea] = useState('home');
  return (
    <TabBar
      style={{ width: '100%', maxWidth: 390 }}
      value={area}
      onValueChange={setArea}
      items={[
        { value: 'home', label: 'Home', icon: <HomeIcon /> },
        { value: 'tasks', label: 'Tasks', icon: <CheckCircleIcon /> },
        { value: 'inbox', label: 'Inbox', icon: <InboxIcon /> },
        { value: 'me', label: 'Profile', icon: <PersonIcon /> },
      ]}
    />
  );
}

export function Tabs_with_views() {
  return (
    <Tabs
      aria-label="Project"
      items={[
        { value: 'overview', label: 'Overview', content: 'Goal, owner and timeline.' },
        { value: 'files', label: 'Files', content: '24 files, 3 added this week.' },
        { value: 'activity', label: 'Activity', content: 'Mira edited the brief an hour ago.' },
      ]}
    />
  );
}

export function Breadcrumb_path() {
  return <Breadcrumb items={[{ label: 'Projects', href: '#breadcrumb' }, { label: 'Website', href: '#breadcrumb' }, { label: 'Launch plan' }]} />;
}

export function Sidebar_groups() {
  const [page, setPage] = useState('inbox');
  return (
    <Sidebar
      style={{ width: 240, minHeight: 360, boxSizing: 'border-box' }}
      brand="Harbor"
      brandMark={<BookmarkIcon />}
      value={page}
      onValueChange={setPage}
      groups={[
        { items: [{ value: 'home', label: 'Home', icon: <HomeIcon /> }, { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, badge: 4 }] },
        { label: 'Workspace', items: [{ value: 'people', label: 'People', icon: <GroupIcon /> }, { value: 'reports', label: 'Reports', icon: <BarChartIcon /> }, { value: 'settings', label: 'Settings', icon: <SettingsIcon /> }] },
      ]}
    />
  );
}

export function EmptyState_first_use() {
  return <EmptyState title="No tasks yet" message="Tasks you add or get from your team show up here." action={<Button size="large" leadingIcon={<AddIcon />}>Add a task</Button>} />;
}

export function Table_sort_and_select() {
  const people = [
    { id: 'a', name: 'Amal Noor', role: 'Designer', hours: 32, status: 'Active' },
    { id: 'b', name: 'Jonas Beck', role: 'Engineer', hours: 38, status: 'Active' },
    { id: 'c', name: 'Mira Shah', role: 'Researcher', hours: 21, status: 'Away' },
    { id: 'd', name: 'Teo Rossi', role: 'Writer', hours: 27, status: 'Active' },
  ];
  const [selected, setSelected] = useState(['b']);
  const [sort, setSort] = useState<Sort>({ key: 'name', direction: 'ascending' });
  const rows = [...people].sort((a, b) => {
    const order = sort.key === 'hours' ? a.hours - b.hours : a.name.localeCompare(b.name);
    return sort.direction === 'ascending' ? order : -order;
  });
  return (
    <Table
      aria-label="Team"
      rows={rows}
      getRowId={(r) => r.id}
      getRowLabel={(r) => r.name}
      selectable
      selectedIds={selected}
      onSelectionChange={setSelected}
      sort={sort}
      onSortChange={setSort}
      columns={[
        { key: 'name', header: 'Name', sortable: true },
        { key: 'role', header: 'Role' },
        { key: 'status', header: 'Status', render: (r) => <Tag size="small" color={r.status === 'Active' ? 'success' : 'neutral'}>{r.status}</Tag> },
        { key: 'hours', header: 'Hours', align: 'end', sortable: true },
      ]}
      footer={<TableFooter summary={`${selected.length} selected, 1 to 4 of 12`} onPrevious={null} onNext={() => {}} />}
    />
  );
}

export function List_rows() {
  return (
    <List style={{ width: '100%', maxWidth: 420 }}>
      <ListItem leading={<Avatar initials="GR" tone="olive" />} title="Groceries" subtitle="Today, 10:24" trailing="−SAR 186" trailingStatus="danger" />
      <ListItem leading={<Avatar icon={<CreditCardIcon />} tone="violet" />} title="Refund" subtitle="Yesterday" trailing="+SAR 54" trailingStatus="success" />
      <ListItem leading={<Avatar icon={<SettingsIcon />} />} title="Account settings" subtitle="Name, password and alerts" onClick={() => {}} />
    </List>
  );
}

export function Avatar_tones() {
  return (
    <>
      <Avatar size="small" initials="A" />
      <Avatar initials="MS" tone="violet" />
      <Avatar initials="JB" tone="cobalt" />
      <Avatar icon={<PersonIcon />} tone="coral" />
      <Avatar size="large" initials="TR" tone="magenta" aria-label="Teo Rossi" />
    </>
  );
}

export function Stat_with_trend() {
  return (
    <>
      <Stat label="Visitors this week" value="12,480" note={<Trend direction="up" good>8% more than last week</Trend>} />
      <Stat size="small" label="Reply time" value="1h 12m" note={<Trend direction="down" good>18 min faster</Trend>} />
    </>
  );
}

export function Rating_score() {
  return <Rating value={4.6} />;
}

export function Days_streak() {
  return (
    <Days
      style={{ width: '100%', maxWidth: 360 }}
      aria-label="This week: three days done"
      days={[{ label: 'Mon', state: 'done' }, { label: 'Tue', state: 'done' }, { label: 'Wed', state: 'done' }, { label: 'Thu', state: 'today', mark: 17 }, { label: 'Fri', mark: 18 }, { label: 'Sat', mark: 19 }, { label: 'Sun', mark: 20 }]}
    />
  );
}

export function Message_thread() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%' }}>
      <Message author="Mira Shah" time="10:42" avatar={<Avatar initials="MS" tone="violet" />}>Can I change the delivery address after ordering?</Message>
      <Message kind="out" author="Jonas" time="10:45" avatar={<Avatar initials="JB" tone="cobalt" />}>Yes, until the parcel ships. I updated it for you.</Message>
      <Message kind="note" author="Jonas" time="10:46">Address checked by phone.</Message>
    </div>
  );
}

export function LineChart_with_comparison() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <LineChart
        aria-label="Visits rose from 320 on Monday to 610 on Sunday, above last week every day but Tuesday"
        labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        values={[320, 360, 450, 430, 520, 560, 610]}
        compare={{ values: [300, 380, 390, 400, 410, 440, 450] }}
      />
      <ChartLegend items={[{ label: 'This week' }, { label: 'Last week (dashed)', color: 'cobalt' }]} />
    </div>
  );
}

export function BarChart_one_highlight() {
  return (
    <BarChart
      style={{ width: '100%', maxWidth: 420 }}
      aria-label="Spending peaked on Friday at SAR 620"
      selected="Fri"
      data={[{ label: 'Mon', value: 210 }, { label: 'Tue', value: 340 }, { label: 'Wed', value: 180 }, { label: 'Thu', value: 420 }, { label: 'Fri', value: 620, display: 'SAR 620' }, { label: 'Sat', value: 380 }, { label: 'Sun', value: 150 }]}
    />
  );
}

export function DonutChart_with_legend() {
  return (
    <>
      <DonutChart
        aria-label="Rent is half of the spending"
        center={<Stat size="small" label="Total" value="8,400" />}
        data={[{ label: 'Rent', value: 4200, color: 'cobalt' }, { label: 'Food', value: 2300, color: 'olive' }, { label: 'Travel', value: 1900, color: 'coral' }]}
      />
      <ChartLegend style={{ flexDirection: 'column', gap: 8 }} items={[{ label: 'Rent, 4,200', color: 'cobalt' }, { label: 'Food, 2,300', color: 'olive' }, { label: 'Travel, 1,900', color: 'coral' }]} />
    </>
  );
}

export function Sparkline_in_a_stat() {
  return (
    <>
      <Stat size="small" label="Sign-ups" value="284" />
      <Sparkline aria-label="Rising over eight weeks" values={[12, 18, 15, 24, 22, 31, 36, 42]} />
    </>
  );
}

export function HeatMap_busy_hours() {
  const day = (peak: number) => Array.from({ length: 24 }, (_, h) => Math.max(0, peak - Math.abs(h - 13) * 1.6));
  return <HeatMap style={{ width: '100%' }} aria-label="Busiest from 11:00 to 15:00, most of all on Tuesday" rows={[{ label: 'Mon', values: day(9) }, { label: 'Tue', values: day(14) }, { label: 'Wed', values: day(11) }, { label: 'Thu', values: day(8) }, { label: 'Fri', values: day(5) }]} />;
}

export function Text_styles() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Text variant="display-lg" as="p">Display large</Text>
      <Text variant="heading-lg" as="p">Heading large</Text>
      <Text variant="heading-md" as="p">Heading medium</Text>
      <Text variant="body-lg">Body large, for longer reading.</Text>
      <Text>Body, the default for interface text.</Text>
      <Text variant="label">Label</Text>
      <Text variant="caption">Caption, for details</Text>
    </div>
  );
}

export function Divider_both_ways() {
  return (
    <div style={{ display: 'flex', gap: 16, height: 24, alignItems: 'center' }}>
      <span>Drafts</span><Divider orientation="vertical" /><span>Sent</span><Divider orientation="vertical" /><span>Archive</span>
    </div>
  );
}

export function Layout_phone_screen() {
  const [tab, setTab] = useState('home');
  return (
    <div className="tp-app tp-mobile docs-phone">
      <TopBar variant="flat" title="Good morning" trailing={<IconButton size="large" icon={<NotificationsIcon />} aria-label="Notifications" />} />
      <Page className="tp-stagger">
        <Card variant="hero"><Stat display label="Saved this month" value="SAR 1,240" note="62% of your goal" /><Progress aria-label="Goal" value={62} /></Card>
        <Section title="This week"><Days aria-label="Saving streak" days={[{ label: 'Mon', state: 'done' }, { label: 'Tue', state: 'done' }, { label: 'Wed', state: 'today', mark: 16 }, { label: 'Thu', mark: 17 }, { label: 'Fri', mark: 18 }]} /></Section>
        <Section title="Recent" action={<Button variant="text" size="small">See all</Button>}>
          <List>
            <ListItem leading={<Avatar initials="TR" tone="cobalt" />} title="Transfer to savings" subtitle="Today" trailing="+SAR 200" trailingStatus="success" />
            <ListItem leading={<Avatar initials="CO" tone="coral" />} title="Coffee" subtitle="Yesterday" trailing="−SAR 18" trailingStatus="danger" />
          </List>
        </Section>
      </Page>
      <ActionBar><Button size="large" fullWidth leadingIcon={<AddIcon />}>Add money</Button></ActionBar>
      <TabBar value={tab} onValueChange={setTab} items={[{ value: 'home', label: 'Home', icon: <HomeIcon /> }, { value: 'plan', label: 'Plan', icon: <BarChartIcon /> }, { value: 'me', label: 'Profile', icon: <PersonIcon /> }]} />
    </div>
  );
}

export function Layout_desktop_page() {
  const [page, setPage] = useState('inbox');
  return (
    <div className="tp-app tp-desktop docs-desktop">
      <AppShell
        topBar={<TopBar style={{ justifyContent: 'flex-end' }} trailing={<><IconButton icon={<NotificationsIcon />} aria-label="Notifications" /><Avatar initials="MS" tone="violet" aria-label="Mira Shah" /></>} />}
        sidebar={<Sidebar brand="Harbor" brandMark={<BookmarkIcon />} value={page} onValueChange={setPage} groups={[{ items: [{ value: 'home', label: 'Home', icon: <HomeIcon /> }, { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, badge: 4 }, { value: 'reports', label: 'Reports', icon: <BarChartIcon /> }] }]} />}
      >
        <PageHead title="Inbox" description="4 conversations need a reply" actions={<Button leadingIcon={<SendIcon />}>New message</Button>} />
        <Toolbar>
          <Input label="Search" hideLabel placeholder="Search messages" leadingIcon={<SearchIcon />} />
          <Button variant="outlined" color="neutral" leadingIcon={<FilterListIcon />}>Filter</Button>
        </Toolbar>
        <Grid columns={3}>
          <Card><Stat size="small" label="Open" value="18" /></Card>
          <Card><Stat size="small" label="Reply time" value="42 min" /></Card>
          <Card><Stat size="small" label="Solved today" value="9" /></Card>
        </Grid>
        <Alert title="Quiet hours start at 18:00" leadingIcon={<InfoIcon />}>New messages wait until the morning.</Alert>
      </AppShell>
    </div>
  );
}
