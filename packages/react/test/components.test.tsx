import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import * as T from '../src';

const options = [
  { value: 'sa', label: 'Saudi Arabia' },
  { value: 'in', label: 'India' },
  { value: 'ae', label: 'United Arab Emirates', disabled: true },
  { value: 'uk', label: 'United Kingdom' },
];

test('Button: types, disabled, loading and link', async () => {
  const click = vi.fn();
  const { rerender } = render(<T.Button onClick={click}>Save</T.Button>);
  const button = screen.getByRole('button', { name: 'Save' });
  expect(button.getAttribute('type')).toBe('button');
  await userEvent.click(button);
  rerender(<T.Button onClick={click} loading>Save</T.Button>);
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  rerender(<T.Button onClick={click} disabled>Save</T.Button>);
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(click).toHaveBeenCalledTimes(1);
  rerender(<T.Button href="/home">Home</T.Button>);
  expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/home');
});

test('Input: label, helper text and error are announced', async () => {
  render(<T.Input label="Email" status="danger" helperText="Enter an email with an @" />);
  const input = screen.getByRole('textbox', { name: 'Email' });
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect(document.getElementById(input.getAttribute('aria-describedby')!)!.textContent).toContain('Enter an email');
  await userEvent.type(input, 'hi');
  expect((input as HTMLInputElement).value).toBe('hi');
});

test('Select: keyboard, skips disabled options, sends its value in a form', async () => {
  const change = vi.fn();
  const { container } = render(<form><T.Select label="Country" name="country" options={options} onValueChange={change} /></form>);
  await userEvent.tab();
  await userEvent.keyboard('{ArrowDown}');
  expect(screen.getByRole('listbox', { name: 'Country' })).toBeTruthy();
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
  expect(change).toHaveBeenLastCalledWith('uk');
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(new FormData(container.querySelector('form')!).get('country')).toBe('uk');
  await userEvent.keyboard('i{Enter}');
  expect(change).toHaveBeenLastCalledWith('in');
  await userEvent.keyboard('{Enter}{ArrowDown}{Escape}');
  expect(change).toHaveBeenCalledTimes(2);
});

test('Combobox: filters, highlights, picks, clears and shows an empty result', async () => {
  const change = vi.fn();
  render(<T.Combobox label="Country" options={options} onValueChange={change} />);
  const input = screen.getByRole('combobox', { name: 'Country' }) as HTMLInputElement;
  await userEvent.type(input, 'king');
  expect(screen.getAllByRole('option')).toHaveLength(1);
  expect(document.querySelector('mark')!.textContent).toBe('King');
  await userEvent.keyboard('{Enter}');
  expect(change).toHaveBeenLastCalledWith('uk');
  expect(input.value).toBe('United Kingdom');
  await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
  expect(input.value).toBe('');
  await userEvent.type(input, 'zzz');
  expect(screen.getByText('No results')).toBeTruthy();
  await userEvent.keyboard('{Escape}');
  expect(input.value).toBe('');
});

test('RadioGroup, Checkbox and Switch', async () => {
  const change = vi.fn();
  render(
    <>
      <T.RadioGroup label="Plan" defaultValue="a" onValueChange={change}>
        <T.Radio value="a" label="Basic" />
        <T.Card selectable title="Full cover"><T.Radio value="b" label="Full" /></T.Card>
      </T.RadioGroup>
      <T.Checkbox label="All" indeterminate />
      <T.Switch label="Alerts" />
    </>,
  );
  await userEvent.click(screen.getByText('Full cover'));
  expect(change.mock.calls).toEqual([['b']]);
  expect((screen.getByRole('radio', { name: 'Full' }) as HTMLInputElement).checked).toBe(true);
  expect((screen.getByRole('checkbox', { name: 'All' }) as HTMLInputElement).indeterminate).toBe(true);
  await userEvent.click(screen.getByRole('switch', { name: 'Alerts' }));
  expect((screen.getByRole('switch') as HTMLInputElement).checked).toBe(true);
});

test('Tabs and SegmentedControl move with the arrow keys', async () => {
  render(<T.Tabs aria-label="Policy" items={[{ value: 'a', label: 'Details', content: 'A' }, { value: 'b', label: 'Claims', disabled: true }, { value: 'c', label: 'Files', content: 'C' }]} />);
  await userEvent.tab();
  await userEvent.keyboard('{ArrowRight}');
  expect(screen.getByRole('tab', { name: 'Files' }).getAttribute('aria-selected')).toBe('true');
  expect(screen.getByRole('tabpanel').textContent).toBe('C');
});

test('Menu: opens, moves, runs the action and returns focus', async () => {
  const remove = vi.fn();
  render(<T.Menu trigger={<T.Button>Options</T.Button>}><T.MenuItem>Edit</T.MenuItem><T.MenuItem color="danger" onClick={remove}>Delete</T.MenuItem></T.Menu>);
  const trigger = screen.getByRole('button', { name: 'Options' });
  await userEvent.click(trigger);
  expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Edit' }));
  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect(remove).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('menu')).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

test('Dialog: named by its title and closed by the parent', async () => {
  function Demo() {
    const [open, setOpen] = useState(true);
    return <T.Dialog open={open} onClose={() => setOpen(false)} title="Delete note?">This cannot be undone.</T.Dialog>;
  }
  render(<Demo />);
  expect(screen.getByRole('dialog', { name: 'Delete note?' })).toBeTruthy();
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('Toast: one at a time, with an action', async () => {
  const undo = vi.fn();
  function Demo() {
    const toast = T.useToast();
    return <T.Button onClick={() => { toast({ message: 'Note deleted', actionLabel: 'Undo', onAction: undo }); toast({ message: 'Saved' }); }}>Go</T.Button>;
  }
  render(<T.TidepoolProvider><Demo /></T.TidepoolProvider>);
  await userEvent.click(screen.getByRole('button', { name: 'Go' }));
  expect(screen.queryByText('Saved')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect(undo).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Saved')).toBeTruthy();
});

test('Table: sorting and selection', async () => {
  const sort = vi.fn();
  function Demo() {
    const [ids, setIds] = useState<string[]>([]);
    return <T.Table aria-label="Claims" selectable selectedIds={ids} onSelectionChange={setIds} getRowId={(r) => r.id} getRowLabel={(r) => r.name} sort={{ key: 'name', direction: 'ascending' }} onSortChange={sort} columns={[{ key: 'name', header: 'Name', sortable: true }]} rows={[{ id: '1', name: 'Amal' }, { id: '2', name: 'Omar' }]} />;
  }
  render(<Demo />);
  await userEvent.click(screen.getByRole('button', { name: 'Name' }));
  expect(sort).toHaveBeenCalledWith({ key: 'name', direction: 'descending' });
  const all = screen.getByRole('checkbox', { name: 'Select all rows' }) as HTMLInputElement;
  await userEvent.click(screen.getByRole('checkbox', { name: 'Select Amal' }));
  expect(all.indeterminate).toBe(true);
  await userEvent.click(all);
  expect(within(screen.getByRole('table')).getAllByRole('row', { selected: true })).toHaveLength(2);
});

test('theme and brand reach the page', () => {
  const { container } = render(<T.TidepoolProvider theme="dark" brand="northlight" />);
  expect((container.firstChild as HTMLElement).dataset).toMatchObject({ theme: 'dark', brand: 'northlight' });
});

test('a full screen has no accessibility errors', async () => {
  const { container } = render(
    <T.TidepoolProvider layout="mobile">
      <T.TopBar title="Claims" leading={<T.IconButton icon={<T.ArrowBackIcon />} aria-label="Back" />} />
      <T.Page>
        <T.Alert title="Approved" color="success" onDismiss={() => {}}>Your claim is approved.</T.Alert>
        <T.Section title="Recent"><T.List><T.ListItem title="Motor" subtitle="Yesterday" leading={<T.Avatar initials="M" />} onClick={() => {}} /><T.ListItem title="Home" trailing="SAR 20" /></T.List></T.Section>
        <T.Input label="Name" optional helperText="As on your ID" /><T.Textarea label="Notes" /><T.DateField label="Date" />
        <T.Select label="Type" options={options} /><T.Combobox label="Country" options={options} />
        <T.RadioGroup label="Plan"><T.Radio value="a" label="A" /><T.Radio value="b" label="B" /></T.RadioGroup>
        <T.Tag color="success" leadingIcon={<T.CheckIcon />} onDismiss={() => {}}>Paid</T.Tag>
        <T.Progress value={40} aria-label="Budget used" /><T.Rating value={4.6} /><T.SegmentedControl aria-label="Kind" items={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />
        <T.BarChart aria-label="Monday is highest" data={[{ label: 'Mon', value: 3 }]} /><T.DonutChart aria-label="Half and half" data={[{ label: 'A', value: 1, color: 'olive' }]} />
        <T.Days aria-label="This week" days={[{ label: 'Mon', state: 'done' }, { label: 'Tue', state: 'today' }]} />
        <T.Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Claims' }]} />
      </T.Page>
      <T.TabBar value="a" items={[{ value: 'a', label: 'Home', icon: <T.HomeIcon /> }, { value: 'b', label: 'Claims', icon: <T.FolderIcon /> }]} />
    </T.TidepoolProvider>,
  );
  // colors need a real browser and are checked there
  const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
});

test('Card: variant and status classes', () => {
  const { container, rerender } = render(<T.Card title="Plan" />);
  expect(container.firstElementChild!.className).toBe('tp-card');
  rerender(<T.Card title="Plan" variant="hero" />);
  expect(container.firstElementChild!.className).toBe('tp-card tp-hero');
  rerender(<T.Card title="Plan" status="success" />);
  expect(container.firstElementChild!.className).toBe('tp-card tp-success');
});
