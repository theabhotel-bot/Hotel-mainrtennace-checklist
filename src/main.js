/* Aster House Engineering Suite
 * A deliberately client-first demo: the inspection workflow, scheduling view and
 * management records are persisted in localStorage so the prototype is useful
 * even when a technician briefly loses connectivity.
 */
import './styles.css';

const STORAGE_KEY = 'aster-house-engineering-v1';
const today = '2026-08-10';
const todayLong = 'Monday, 10 August 2026';

const iconPaths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3.8A1.8 1.8 0 0 1 10.8 2h2.4A1.8 1.8 0 0 1 15 3.8v.7M8.5 10h7M8.5 14h7M8.5 18h4"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  layers: '<path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4M4 17l8 4 8-4"/>',
  box: '<path d="m4 7 8-4 8 4v10l-8 4-8-4V7Z"/><path d="m4 7 8 4 8-4M12 11v10"/>',
  door: '<path d="M5 21h14M7 21V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21M10 12h.01"/><circle cx="13.8" cy="12" r=".7"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
  wrench: '<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3.5 17.5a2.1 2.1 0 0 0 3 3l4.8-4.8a5 5 0 0 0 6.4-6.4l-3.2 3.2-2.5-.5-.5-2.5 3.2-3.2Z"/>',
  alert: '<path d="M10.3 4.2 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  chart: '<path d="M4 19V5M4 19h17"/><path d="m7 15 3-4 3 2 5-7"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 9h18M7 13h.01M12 13h.01M17 13h.01M7 17h.01M12 17h.01"/>',
  users: '<path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 10.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 3a4 4 0 0 1 0 7.8M21 20v-1.5a4 4 0 0 0-3-3.9"/>',
  settings: '<path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3.1 1.3v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3.1-1.3l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-1.3-3.1h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 1.3-3.1l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3.1-1.3v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3.1 1.3l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 1.3 3.1h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3.1Z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 4 1.8c-.9.8-1.7 1.1-1.7 2.5M12 17h.01"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrowUp: '<path d="m6 15 6-6 6 6"/>',
  arrowDown: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  more: '<circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrowLeft: '<path d="m15 18-6-6 6-6M9 12h12"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  camera: '<path d="M4 7h3l1.4-2h7.2L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  edit: '<path d="m4 16.5-.8 4.3 4.3-.8L19 8.5a2.8 2.8 0 0 0-4-4L4 16.5ZM13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM18 18h2v2h-2zM14 18h2v2h-2z"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
  refresh: '<path d="M20 11a8.1 8.1 0 0 0-14.7-3L3 11m0-5v5h5M4 13a8.1 8.1 0 0 0 14.7 3L21 13m0 5v-5h-5"/>',
  wifi: '<path d="M2.5 8.8a15 15 0 0 1 19 0M5.5 12.5a10 10 0 0 1 13 0M8.8 16.2a5 5 0 0 1 4.4 0M12 20h.01"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z"/>',
  shield: '<path d="M12 3 20 6v5c0 5.2-3.4 8.7-8 10-4.6-1.3-8-4.8-8-10V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/>',
  printer: '<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6z"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  building: '<path d="M4 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M16 9h3a1 1 0 0 1 1 1v11M2 21h20M8 7h4M8 11h4M8 15h4"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  trend: '<path d="M3 17 9 11l4 4 8-9M16 6h5v5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  play: '<path d="m9 5 10 7-10 7V5Z"/>',
  minus: '<path d="M5 12h14"/>',
  save: '<path d="M5 3h12l2 2v16H5V3Z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
};

function icon(name, size = 18, className = '') {
  return `<svg class="icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.grid}</svg>`;
}

function esc(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function initials(name = '') {
  return name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
}

function dateLabel(value) {
  if (!value) return '—';
  const d = new Date(`${value}T12:00:00`);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function timeLabel(value) {
  if (!value) return '';
  return new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function statusBadge(status, tone = '') {
  const key = String(status).toLowerCase().replaceAll(' ', '-');
  const resolvedTone = tone || ({ completed: 'success', pass: 'success', approved: 'success', open: 'danger', critical: 'danger', fail: 'danger', overdue: 'danger', pending: 'warning', 'needs-attention': 'warning', 'in-progress': 'info', assigned: 'info', 'waiting-for-parts': 'warning', closed: 'neutral', 'not-applicable': 'neutral', draft: 'neutral', excellent: 'success', good: 'success', fair: 'warning', poor: 'danger' }[key] || 'neutral');
  return `<span class="status-badge ${resolvedTone}"><span class="status-dot"></span>${esc(status)}</span>`;
}

function priorityBadge(priority) {
  const key = priority.toLowerCase();
  return `<span class="priority ${key}"><span class="priority-dot"></span>${esc(priority)}</span>`;
}

const defaultStaff = [
  { id: 'u-01', name: 'Alex Morgan', email: 'alex.morgan@asterhouse.com', role: 'Maintenance Manager', department: 'Engineering', status: 'Active', initials: 'AM' },
  { id: 'u-02', name: 'John Carter', email: 'john.carter@asterhouse.com', role: 'Technician', department: 'Engineering', status: 'Active', initials: 'JC' },
  { id: 'u-03', name: 'Peter Walsh', email: 'peter.walsh@asterhouse.com', role: 'Technician', department: 'Engineering', status: 'Active', initials: 'PW' },
  { id: 'u-04', name: 'Sarah Kim', email: 'sarah.kim@asterhouse.com', role: 'Technician', department: 'Engineering', status: 'Active', initials: 'SK' },
  { id: 'u-05', name: 'Liam Okafor', email: 'liam.okafor@asterhouse.com', role: 'Technician', department: 'Engineering', status: 'Active', initials: 'LO' },
  { id: 'u-06', name: 'Maya Singh', email: 'maya.singh@asterhouse.com', role: 'Technician', department: 'Engineering', status: 'Active', initials: 'MS' },
  { id: 'u-07', name: 'Diana Brooks', email: 'diana.brooks@asterhouse.com', role: 'Administrator', department: 'Management', status: 'Active', initials: 'DB' },
];

function buildRooms() {
  const rooms = [];
  for (let floor = 1; floor <= 2; floor += 1) {
    for (let n = 1; n <= 10; n += 1) {
      const roomNumber = `${floor}${String(n).padStart(2, '0')}`;
      rooms.push({
        id: `room-${roomNumber}`,
        roomNumber,
        roomType: floor === 1 ? (n < 7 ? 'Standard Room' : 'Deluxe Room') : (n < 6 ? 'Executive Room' : n === 10 ? 'Presidential Suite' : 'Suite'),
        floor: `${floor}th floor`,
        status: ['Inspected', 'Attention', 'Inspected', 'Pending', 'Inspected'][n % 5],
        assets: floor === 1 ? 5 : 6,
        lastInspection: n % 4 === 0 ? '2026-08-09' : '2026-08-10',
      });
    }
  }
  return rooms;
}

function buildAssets() {
  const roomAssets = [
    ['Air Conditioner', 'HVAC', 'Daikin', 'FTXM35', 'Good'],
    ['Smart TV', 'Hotel Room', 'Samsung', 'HG50AU', 'Excellent'],
    ['Electronic Door Lock', 'Security', 'VingCard', 'Essence', 'Good'],
    ['Mini Refrigerator', 'Hotel Room', 'Liebherr', 'TP 1760', 'Fair'],
    ['Water Heater', 'Plumbing', 'Ariston', 'PRO R 50', 'Good'],
  ];
  const assets = [];
  buildRooms().forEach((room, roomIndex) => {
    roomAssets.forEach((asset, assetIndex) => {
      const [name, category, manufacturer, model, condition] = asset;
      assets.push({
        id: `asset-${room.roomNumber}-${assetIndex + 1}`,
        assetCode: `${category === 'HVAC' ? 'HVAC' : category === 'Security' ? 'SEC' : category === 'Plumbing' ? 'PLB' : 'RM'}-${room.roomNumber}-${String(assetIndex + 1).padStart(3, '0')}`,
        name,
        category,
        type: name,
        location: 'Guest Rooms',
        room: `Room ${room.roomNumber}`,
        manufacturer,
        model,
        serial: `AH${room.roomNumber}${String(assetIndex + 1).padStart(3, '0')}`,
        installationDate: '2022-06-14',
        warrantyExpiry: '2027-06-14',
        condition: roomIndex % 11 === 0 && assetIndex === 0 ? 'Poor' : condition,
        status: roomIndex % 13 === 0 && assetIndex === 0 ? 'Needs service' : 'Operational',
        nextService: assetIndex === 0 ? '2026-08-12' : '2026-09-01',
        history: [
          { date: '2026-08-03', technician: 'Peter Walsh', activity: 'Filter cleaning', result: 'Completed' },
          { date: '2026-07-21', technician: 'John Carter', activity: 'Routine inspection', result: 'Pass' },
        ],
      });
    });
  });
  const extra = [
    ['Diesel Generator 1', 'Electrical', 'Plant Room', 'Generator Room', 'Cummins', 'C150D5', 'Good'],
    ['Diesel Generator 2', 'Electrical', 'Plant Room', 'Generator Room', 'Caterpillar', 'C4.4', 'Good'],
    ['Main Chiller', 'HVAC', 'Plant Room', 'HVAC Plant Room', 'Trane', 'RTAC 120', 'Fair'],
    ['Fire Pump', 'Fire & Safety', 'Plant Room', 'Fire Pump Room', 'Grundfos', 'CR 32', 'Good'],
    ['Booster Pump', 'Plumbing', 'Plant Room', 'Pump Room', 'Wilo', 'Helix VE', 'Excellent'],
    ['Fire Alarm Panel', 'Fire & Safety', 'Public Area', 'Reception', 'Honeywell', 'Notifier NFS2', 'Good'],
    ['Pool Filtration System', 'Plumbing', 'External Area', 'Swimming Pool External Area', 'AstralPool', 'Cantabric', 'Fair'],
    ['Laundry Extract Fan', 'HVAC', 'Back of House', 'Laundry', 'Systemair', 'K EC', 'Good'],
    ['Main Transformer', 'Electrical', 'Plant Room', 'Transformer Area', 'Schneider', 'Trihal', 'Excellent'],
    ['Water Treatment Unit', 'Plumbing', 'Plant Room', 'Water Treatment Area', 'Pentair', 'WS1', 'Good'],
    ['Server Room UPS', 'Electrical', 'Back of House', 'Server/IT Room', 'APC', 'Smart-UPS', 'Good'],
    ['Kitchen AHU', 'HVAC', 'Back of House', 'Kitchen', 'Carrier', '39HQ', 'Fair'],
  ];
  extra.forEach((item, index) => {
    const [name, category, location, room, manufacturer, model, condition] = item;
    assets.push({
      id: `asset-plant-${index + 1}`,
      assetCode: `PLT-${String(index + 1).padStart(3, '0')}`,
      name, category, type: name, location, room, manufacturer, model,
      serial: `AH-PLT-${String(index + 1).padStart(4, '0')}`,
      installationDate: '2021-04-18', warrantyExpiry: '2026-12-31', condition, status: condition === 'Fair' ? 'Needs service' : 'Operational', nextService: '2026-08-15',
      history: [{ date: '2026-08-08', technician: 'Sarah Kim', activity: 'Routine inspection', result: 'Pass' }, { date: '2026-06-12', technician: 'Liam Okafor', activity: 'Preventive maintenance', result: 'Completed' }],
    });
  });
  return assets;
}

const demoItems = {
  electrical: ['Room lights working', 'Bedside lights working', 'Switches working', 'Electrical sockets working', 'TV working', 'Telephone working'],
  hvac: ['AC cooling properly', 'AC remote working', 'Thermostat working', 'No unusual noise', 'AC drain clear'],
  plumbing: ['Toilet flushing', 'Wash basin working', 'Shower working', 'Hot water available', 'No water leakage', 'Drainage working'],
  furniture: ['Bed condition satisfactory', 'Mattress satisfactory', 'Wardrobe working', 'Drawers working', 'Desk/chair satisfactory'],
  safety: ['Smoke detector operational', 'Door lock working', 'Door closer working', 'Emergency signage visible', 'Safe operational'],
};

function checklistItemsFrom(groups) {
  let sequence = 1;
  return groups.flatMap(([category, key]) => demoItems[key].map(description => ({ id: `item-${sequence++}`, category, description, mandatory: true, result: '', comment: '', photo: '' })));
}

function buildTasks() {
  const guestItems = checklistItemsFrom([['Electrical', 'electrical'], ['HVAC', 'hvac'], ['Plumbing', 'plumbing'], ['Furniture', 'furniture'], ['Safety', 'safety']]);
  const lobbyItems = ['Lobby lights', 'Decorative lights', 'Air conditioning', 'Reception sockets', 'Automatic doors', 'Entrance doors', 'CCTV', 'Fire extinguishers', 'Smoke detectors', 'Emergency lighting', 'Floor condition', 'Ceiling condition', 'Wall condition', 'Furniture', 'Public toilets'].map((description, i) => ({ id: `lobby-${i + 1}`, category: i < 4 ? 'Electrical & HVAC' : 'Public Realm', description, mandatory: i < 12, result: i < 7 ? 'Pass' : '', comment: '', photo: '' }));
  const generatorItems = ['Generator oil level', 'Coolant level', 'Fuel level', 'Battery voltage', 'Battery terminals', 'Engine temperature', 'Oil pressure', 'Fuel leakage', 'Oil leakage', 'Coolant leakage', 'Abnormal noise', 'Exhaust condition', 'Generator control panel', 'Emergency stop', 'Room ventilation', 'Fire extinguisher', 'Housekeeping'].map((description, i) => ({ id: `generator-${i + 1}`, category: 'Generator Room', description, mandatory: true, result: i < 10 ? 'Pass' : '', comment: '', photo: '' }));
  const extItems = ['External lighting', 'Perimeter lighting', 'Car park lights', 'Security gate', 'Gate motor', 'CCTV', 'Drainage', 'Water leaks', 'Garden irrigation', 'External walls', 'External electrical equipment', 'Generator area', 'Inverter monitoring connection', 'Outdoor Wi-Fi access point', 'General cleanliness / housekeeping'].map((description, i) => ({ id: `external-${i + 1}`, category: 'External Areas', description, mandatory: true, result: '', comment: '', photo: '' }));
  return [
    { id: 'task-001', code: 'INSP-1024', title: 'Guest Room Inspection', scope: 'Rooms 101–110', area: 'Guest Rooms', location: 'Rooms 101–110', checklist: 'Daily Guest Room Checklist', assignee: 'John Carter', assigneeId: 'u-02', priority: 'High', status: 'Pending', due: '10:00', progress: 0, items: guestItems, scheduledDate: today },
    { id: 'task-002', code: 'INSP-1025', title: 'Lobby Inspection', scope: 'Hotel Lobby', area: 'Public Areas', location: 'Lobby', checklist: 'Lobby Daily Checklist', assignee: 'Sarah Kim', assigneeId: 'u-04', priority: 'Medium', status: 'Completed', due: '09:00', progress: 100, completedAt: '2026-08-10T08:42:00', items: lobbyItems, scheduledDate: today },
    { id: 'task-003', code: 'INSP-1026', title: 'Generator Check', scope: 'Generator Room', area: 'Plant / Engineering', location: 'Generator Room', checklist: 'Generator Room Checklist', assignee: 'Peter Walsh', assigneeId: 'u-03', priority: 'High', status: 'Pending', due: '11:30', progress: 0, items: generatorItems, scheduledDate: today },
    { id: 'task-004', code: 'INSP-1027', title: 'External Inspection', scope: 'External Areas', area: 'External Areas', location: 'External Area', checklist: 'External Area Weekly Checklist', assignee: 'Liam Okafor', assigneeId: 'u-05', priority: 'Medium', status: 'Pending', due: '14:00', progress: 0, items: extItems, scheduledDate: today },
    { id: 'task-005', code: 'INSP-1028', title: 'Room 205 Follow-up', scope: 'Room 205 · AC', area: 'Guest Rooms', location: 'Room 205', checklist: 'Guest Room Preventive Maintenance', assignee: 'John Carter', assigneeId: 'u-02', priority: 'Critical', status: 'Overdue', due: 'Yesterday', progress: 45, items: guestItems.map((item, i) => ({ ...item, id: `follow-${i + 1}`, result: i < 7 ? 'Pass' : '' })), scheduledDate: '2026-08-09' },
  ];
}

function buildChecklists() {
  return [
    { id: 'cl-001', name: 'Daily Guest Room Checklist', description: 'Full in-room inspection covering guest comfort, safety and core services.', area: 'Guest Rooms', category: 'Hotel Room', frequency: 'Daily', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], department: 'Engineering', items: 27, active: true, updated: '08 Aug 2026' },
    { id: 'cl-002', name: 'Lobby Daily Checklist', description: 'Public-facing arrival experience and life-safety checks.', area: 'Public Areas', category: 'General', frequency: 'Daily', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], department: 'Engineering', items: 15, active: true, updated: '07 Aug 2026' },
    { id: 'cl-003', name: 'Generator Room Checklist', description: 'Daily generator, ventilation, fuel and emergency readiness checks.', area: 'Plant / Engineering', category: 'Electrical', frequency: 'Daily', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], department: 'Engineering', items: 17, active: true, updated: '05 Aug 2026' },
    { id: 'cl-004', name: 'External Area Weekly Checklist', description: 'External lighting, security, drainage and housekeeping inspection.', area: 'External Areas', category: 'General', frequency: 'Weekly', days: ['Mon'], department: 'Engineering', items: 15, active: true, updated: '03 Aug 2026' },
    { id: 'cl-005', name: 'Pool Plant Preventive Maintenance', description: 'Filtration, pumps and water quality preventive inspection.', area: 'External Areas', category: 'Plumbing', frequency: 'Weekly', days: ['Wed', 'Sat'], department: 'Engineering', items: 12, active: false, updated: '28 Jul 2026' },
];
}

function buildAreas() {
  return [
    { id: 'area-guest', name: 'Guest Rooms', type: 'Guest Rooms', count: 20, assets: 100, openFaults: 2, color: 'blue' },
    { id: 'area-public', name: 'Public Areas', type: 'Public Areas', count: 10, assets: 36, openFaults: 1, color: 'purple' },
    { id: 'area-boh', name: 'Back of House', type: 'Back-of-House', count: 9, assets: 24, openFaults: 0, color: 'orange' },
    { id: 'area-plant', name: 'Plant / Engineering', type: 'Plant / Engineering', count: 5, assets: 18, openFaults: 1, color: 'red' },
    { id: 'area-external', name: 'External Areas', type: 'External Areas', count: 10, assets: 16, openFaults: 1, color: 'green' },
  ];
}

function buildFaults() {
  return [
    { id: 'F-2048', description: 'Room 204 AC not cooling', asset: 'HVAC-ROOM-204-001', location: 'Room 204', area: 'Guest Rooms', reportedBy: 'John Carter', assignedTo: 'John Carter', priority: 'High', status: 'In Progress', reportedAt: '2026-08-10T08:58:00', dueDate: '2026-08-11', category: 'HVAC', recurrence: 3 },
    { id: 'F-2047', description: 'Generator battery voltage below threshold', asset: 'PLT-001', location: 'Generator Room', area: 'Plant / Engineering', reportedBy: 'Peter Walsh', assignedTo: 'Peter Walsh', priority: 'Critical', status: 'Open', reportedAt: '2026-08-10T07:42:00', dueDate: '2026-08-10', category: 'Electrical', recurrence: 1 },
    { id: 'F-2046', description: 'Water leak beneath basin', asset: 'PLB-ROOM-205-005', location: 'Room 205', area: 'Guest Rooms', reportedBy: 'Sarah Kim', assignedTo: 'Liam Okafor', priority: 'Medium', status: 'Assigned', reportedAt: '2026-08-09T15:24:00', dueDate: '2026-08-12', category: 'Plumbing', recurrence: 3 },
    { id: 'F-2045', description: 'Lobby automatic door sensor intermittent', asset: 'SEC-LOBBY-002', location: 'Lobby', area: 'Public Areas', reportedBy: 'Maya Singh', assignedTo: 'Sarah Kim', priority: 'Medium', status: 'Waiting for Parts', reportedAt: '2026-08-08T11:15:00', dueDate: '2026-08-14', category: 'Security', recurrence: 1 },
    { id: 'F-2044', description: 'External parking light not operating', asset: 'EXT-017', location: 'Car Park', area: 'External Areas', reportedBy: 'Liam Okafor', assignedTo: 'Liam Okafor', priority: 'Low', status: 'Open', reportedAt: '2026-08-07T19:40:00', dueDate: '2026-08-15', category: 'Electrical', recurrence: 1 },
    { id: 'F-2043', description: 'Room 205 AC drain partially blocked', asset: 'HVAC-ROOM-205-001', location: 'Room 205', area: 'Guest Rooms', reportedBy: 'John Carter', assignedTo: 'Peter Walsh', priority: 'High', status: 'Completed', reportedAt: '2026-08-05T09:05:00', dueDate: '2026-08-06', resolvedAt: '2026-08-06T14:30:00', category: 'HVAC', recurrence: 5 },
    { id: 'F-2042', description: 'Fire extinguisher seal replaced', asset: 'FIR-REC-001', location: 'Reception', area: 'Public Areas', reportedBy: 'Sarah Kim', assignedTo: 'Sarah Kim', priority: 'Low', status: 'Closed', reportedAt: '2026-08-04T12:02:00', dueDate: '2026-08-05', resolvedAt: '2026-08-05T10:15:00', category: 'Fire & Safety', recurrence: 1 },
    { id: 'F-2041', description: 'Laundry extract fan vibration', asset: 'HVAC-BOH-004', location: 'Laundry', area: 'Back of House', reportedBy: 'Peter Walsh', assignedTo: 'Maya Singh', priority: 'Medium', status: 'Verified', reportedAt: '2026-08-02T08:40:00', dueDate: '2026-08-04', resolvedAt: '2026-08-04T16:20:00', category: 'HVAC', recurrence: 2 },
  ];
}

function buildInitialState() {
  return {
    route: 'dashboard',
    currentUser: defaultStaff[0],
    staff: defaultStaff,
    rooms: buildRooms(),
    assets: buildAssets(),
    areas: buildAreas(),
    checklists: buildChecklists(),
    tasks: buildTasks(),
    faults: buildFaults(),
    notifications: [
      { id: 'n1', icon: 'alert', tone: 'danger', title: 'Critical fault reported', text: 'Generator battery voltage is below threshold.', time: '18 min ago', unread: true },
      { id: 'n2', icon: 'clock', tone: 'warning', title: 'Inspection overdue', text: 'Room 205 follow-up is past due.', time: '1 hr ago', unread: true },
      { id: 'n3', icon: 'checkCircle', tone: 'success', title: 'Work awaiting approval', text: 'Lobby automatic door repair is ready to review.', time: '3 hrs ago', unread: false },
    ],
    audit: [
      { user: 'John Carter', action: 'reported a fault', entity: 'Room 204 AC', time: '10 Aug 2026 · 08:58' },
      { user: 'Peter Walsh', action: 'started inspection', entity: 'Generator Room', time: '10 Aug 2026 · 07:36' },
      { user: 'Alex Morgan', action: 'assigned task', entity: 'External Inspection → Liam Okafor', time: '09 Aug 2026 · 16:20' },
    ],
    metrics: { scheduled: 45, completed: 31, pending: 10, overdue: 4, failed: 7 },
    filters: { global: '', task: '', checklist: '', asset: '', room: '', fault: '', report: '30 days' },
    selectedTaskId: null,
    selectedAssetId: null,
    selectedRoomId: null,
    modal: null,
    toasts: [],
    online: navigator.onLine,
    settings: { hotelName: 'Aster House London', workStart: '07:00', workEnd: '19:00', defaultFrequency: 'Daily', notifications: true, offline: true },
  };
}

function loadState() {
  const initial = buildInitialState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return initial;
    return { ...initial, ...saved, currentUser: initial.currentUser, modal: null, toasts: [], online: navigator.onLine };
  } catch (error) {
    return initial;
  }
}

const state = loadState();
let toastTimer;

function saveState() {
  const { modal, toasts, ...persisted } = state;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted)); } catch (error) { /* Storage is best effort for private mode. */ }
}

function addAudit(action, entity) {
  state.audit.unshift({ user: state.currentUser.name, action, entity, time: `${todayLong.replace(',', ' ·')}` });
  state.audit = state.audit.slice(0, 20);
}

function toast(message, tone = 'success') {
  state.toasts.push({ id: Date.now(), message, tone });
  render();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { state.toasts.shift(); render(); }, 3800);
}

function getTask(id) { return state.tasks.find(task => task.id === id); }
function getAsset(id) { return state.assets.find(asset => asset.id === id); }
function getUnreadCount() { return state.notifications.filter(item => item.unread).length; }

function navItem(route, label, iconName, badge = '') {
  return `<button class="nav-item ${state.route === route ? 'active' : ''}" data-route="${route}" aria-current="${state.route === route ? 'page' : 'false'}">${icon(iconName, 18)}<span>${label}</span>${badge ? `<span class="nav-count">${badge}</span>` : ''}</button>`;
}

function renderSidebar() {
  return `<aside class="sidebar" id="sidebar">
    <div class="brand-row">
      <div class="brand-mark"><span></span><span></span><span></span></div>
      <div><div class="brand-name">Aster House</div><div class="brand-caption">ENGINEERING SUITE</div></div>
      <button class="sidebar-close" data-action="toggle-sidebar" aria-label="Close navigation">${icon('x', 18)}</button>
    </div>
    <button class="property-switcher" data-action="property-switcher"><span class="property-icon">${icon('building', 16)}</span><span class="property-copy"><small>PROPERTY</small><strong>Aster House London</strong></span>${icon('chevronDown', 15)}</button>
    <nav class="sidebar-nav" aria-label="Primary navigation">
      <div class="nav-label">WORKSPACE</div>
      ${navItem('dashboard', 'Dashboard', 'grid')}
      ${navItem('my-tasks', 'My tasks', 'clipboard', '10')}
      ${navItem('inspections', 'Inspections', 'checkCircle')}
      <div class="nav-label separated">MANAGE</div>
      ${navItem('checklists', 'Checklists', 'list')}
      ${navItem('assets', 'Assets', 'box')}
      ${navItem('rooms', 'Rooms', 'door')}
      ${navItem('areas', 'Areas', 'map')}
      ${navItem('faults', 'Faults', 'alert', String(state.faults.filter(f => ['Open', 'Assigned', 'In Progress', 'Waiting for Parts'].includes(f.status)).length))}
      ${navItem('preventive', 'Preventive maintenance', 'wrench')}
      <div class="nav-label separated">INSIGHTS</div>
      ${navItem('reports', 'Reports', 'chart')}
      ${navItem('users', 'Users & roles', 'users')}
      ${navItem('settings', 'Settings', 'settings')}
    </nav>
    <div class="sidebar-bottom">
      <div class="offline-panel"><span class="online-dot ${state.online ? '' : 'offline'}"></span><div><strong>${state.online ? 'System online' : 'Offline mode'}</strong><small>${state.online ? 'All data is synchronised' : 'Changes saved on this device'}</small></div></div>
      <div class="sidebar-user"><div class="avatar avatar-small blue">${initials(state.currentUser.name)}</div><div class="user-copy"><strong>${esc(state.currentUser.name)}</strong><small>${esc(state.currentUser.role)}</small></div>${icon('more', 17)}</div>
    </div>
  </aside>`;
}

function renderTopbar() {
  const routeNames = { dashboard: 'Dashboard', 'my-tasks': 'My tasks', inspections: 'Inspections', inspection: 'Inspection', checklists: 'Checklists', assets: 'Assets', rooms: 'Rooms', areas: 'Areas', faults: 'Faults', preventive: 'Preventive maintenance', reports: 'Reports', users: 'Users & roles', settings: 'Settings' };
  return `<header class="topbar">
    <div class="topbar-left"><button class="mobile-menu" data-action="toggle-sidebar" aria-label="Open navigation">${icon('menu', 21)}</button><div class="breadcrumb"><span>Engineering</span>${icon('chevronRight', 14)}<strong>${routeNames[state.route] || 'Dashboard'}</strong></div></div>
    <div class="topbar-actions">
      <button class="global-search" data-action="focus-search">${icon('search', 17)}<span>Search anything</span><kbd>⌘ K</kbd></button>
      <button class="icon-button help-button" aria-label="Help" data-action="show-help">${icon('help', 19)}</button>
      <button class="icon-button notification-button" aria-label="Notifications" data-action="notifications">${icon('bell', 19)}${getUnreadCount() ? `<span class="notification-dot"></span>` : ''}</button>
      <div class="topbar-avatar avatar blue">${initials(state.currentUser.name)}</div>
    </div>
  </header>`;
}

function pageHeader(eyebrow, title, description, actions = '') {
  return `<div class="page-header"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p></div><div class="page-actions">${actions}</div></div>`;
}

function button(label, action, kind = 'secondary', extra = '') {
  return `<button class="btn ${kind}" data-action="${action}" ${extra}>${label}</button>`;
}

function metricCard(label, value, sub, iconName, tone, trend = '') {
  return `<div class="metric-card"><div class="metric-top"><div class="metric-icon ${tone}">${icon(iconName, 19)}</div>${trend ? `<span class="metric-trend ${trend.startsWith('-') ? 'down' : ''}">${icon(trend.startsWith('-') ? 'arrowDown' : 'arrowUp', 12)}${trend}</span>` : ''}</div><div class="metric-value">${value}</div><div class="metric-label">${label}</div><div class="metric-sub">${sub}</div></div>`;
}

function renderDashboard() {
  const m = state.metrics;
  return `<div class="page dashboard-page">
    ${pageHeader('MONDAY · 10 AUGUST 2026', 'Good morning, Alex', 'Here is what is happening across Aster House today.', `${button(`${icon('qr', 16)}<span>Scan asset</span>`, 'scan-asset', 'secondary', 'class="btn secondary scan-button"')} ${button(`${icon('plus', 16)}<span>New inspection</span>`, 'new-inspection', 'primary')}`)}
    <div class="metrics-grid">
      ${metricCard("Today's scheduled", m.scheduled, 'Across 5 active checklists', 'calendar', 'blue', '+8.4%')}
      ${metricCard('Completed', m.completed, `${Math.round((m.completed / m.scheduled) * 100)}% of today’s schedule`, 'checkCircle', 'green', '+12.1%')}
      ${metricCard('Pending', m.pending, 'Due before end of day', 'clock', 'amber', '')}
      ${metricCard('Overdue', m.overdue, 'Needs immediate attention', 'alert', 'red', '-16.7%')}
      ${metricCard('Open faults', m.openFaults || 5, '2 high priority · 1 critical', 'wrench', 'purple', '')}
    </div>
    <div class="dashboard-grid dashboard-top-grid">
      <section class="card completion-card"><div class="card-heading"><div><h2>Inspection completion</h2><p>Today’s progress across all scheduled checks</p></div><button class="quiet-button" data-route="reports">View report ${icon('chevronRight', 15)}</button></div><div class="completion-body"><div class="donut-wrap"><svg class="donut" viewBox="0 0 120 120"><circle class="donut-track" cx="60" cy="60" r="48"/><circle class="donut-value" cx="60" cy="60" r="48" stroke-dasharray="208 302"/></svg><div class="donut-label"><strong>${Math.round((m.completed / m.scheduled) * 100)}%</strong><span>complete</span></div></div><div class="completion-legend"><div><span class="legend-swatch completed"></span><div><strong>${m.completed} completed</strong><small>Inspections submitted</small></div></div><div><span class="legend-swatch pending"></span><div><strong>${m.pending} pending</strong><small>Scheduled today</small></div></div><div><span class="legend-swatch overdue"></span><div><strong>${m.overdue} overdue</strong><small>Past due time</small></div></div></div></div><div class="completion-footer"><span>${icon('trend', 15)} <strong>12.1%</strong> ahead of yesterday</span><span>Last synced 2 min ago</span></div></section>
      <section class="card trend-card"><div class="card-heading"><div><h2>Maintenance activity</h2><p>Inspections completed over the last 7 days</p></div><select class="compact-select" aria-label="Trend period"><option>Last 7 days</option><option>Last 30 days</option></select></div><div class="trend-chart"><div class="chart-y-labels"><span>40</span><span>30</span><span>20</span><span>10</span><span>0</span></div><div class="line-chart-wrap"><svg viewBox="0 0 620 185" preserveAspectRatio="none" class="line-chart"><defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a9d8f" stop-opacity=".24"/><stop offset="1" stop-color="#2a9d8f" stop-opacity="0"/></linearGradient></defs><path class="chart-grid-line" d="M0 12H620M0 52H620M0 92H620M0 132H620M0 172H620"/><path class="chart-area" d="M0 120 C35 112 55 132 92 94 S140 105 178 76 S230 100 267 62 S320 90 360 75 S420 97 452 42 S505 61 535 27 S580 48 620 18 V185 H0 Z"/><path class="chart-line" d="M0 120 C35 112 55 132 92 94 S140 105 178 76 S230 100 267 62 S320 90 360 75 S420 97 452 42 S505 61 535 27 S580 48 620 18"/><circle cx="452" cy="42" r="5" class="chart-point"/><circle cx="620" cy="18" r="5" class="chart-point"/></svg><div class="chart-x-labels"><span>04 Aug</span><span>05 Aug</span><span>06 Aug</span><span>07 Aug</span><span>08 Aug</span><span>09 Aug</span><span>10 Aug</span></div></div></div><div class="chart-callout"><span class="callout-dot"></span><strong>38 inspections</strong><span>completed today</span><span class="callout-change">+18.5%</span></div></section>
    </div>
    <div class="dashboard-grid dashboard-mid-grid">
      <section class="card schedule-card"><div class="card-heading"><div><h2>Today’s schedule</h2><p>Live status of scheduled maintenance</p></div><button class="quiet-button" data-route="my-tasks">View all ${icon('chevronRight', 15)}</button></div><div class="schedule-list">${renderScheduleRows()}</div></section>
      <section class="card priority-card"><div class="card-heading"><div><h2>Faults by priority</h2><p>Open issues requiring attention</p></div><button class="more-button" aria-label="More options">${icon('more', 18)}</button></div><div class="priority-chart"><div class="bar-row"><span>Critical</span><div class="bar-track"><i class="bar-fill critical" style="width: 18%"></i></div><strong>1</strong></div><div class="bar-row"><span>High</span><div class="bar-track"><i class="bar-fill high" style="width: 52%"></i></div><strong>3</strong></div><div class="bar-row"><span>Medium</span><div class="bar-track"><i class="bar-fill medium" style="width: 34%"></i></div><strong>2</strong></div><div class="bar-row"><span>Low</span><div class="bar-track"><i class="bar-fill low" style="width: 18%"></i></div><strong>1</strong></div></div><div class="priority-total"><strong>7</strong><span>open & in progress faults</span><span class="priority-total-trend">+2 this week</span></div></section>
    </div>
    <div class="dashboard-grid dashboard-bottom-grid">
      <section class="card faults-card"><div class="card-heading"><div><h2>Active faults</h2><p>Latest reports from the engineering team</p></div><button class="quiet-button" data-route="faults">Manage faults ${icon('chevronRight', 15)}</button></div><div class="table-wrap"><table class="data-table compact-table"><thead><tr><th>Fault</th><th>Location</th><th>Priority</th><th>Assigned to</th><th>Status</th><th></th></tr></thead><tbody>${state.faults.filter(f => !['Closed', 'Verified'].includes(f.status)).slice(0, 4).map(faultRow).join('')}</tbody></table></div></section>
      <section class="card health-card"><div class="card-heading"><div><h2>Asset health</h2><p>${state.assets.length} registered assets</p></div><button class="quiet-button" data-route="assets">View register ${icon('chevronRight', 15)}</button></div><div class="health-content"><div class="health-donut"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" class="health-track"/><circle cx="50" cy="50" r="36" class="health-progress" stroke-dasharray="174 226"/></svg><div><strong>77%</strong><small>healthy</small></div></div><div class="health-rows"><div><span class="health-dot excellent"></span><span>Excellent</span><strong>120</strong></div><div><span class="health-dot good"></span><span>Good</span><strong>245</strong></div><div><span class="health-dot fair"></span><span>Fair</span><strong>80</strong></div><div><span class="health-dot poor"></span><span>Poor / critical</span><strong>30</strong></div></div></div><div class="health-warning">${icon('alert', 14)} <span><strong>5 assets</strong> need a condition review</span><button data-route="assets">Review</button></div></section>
    </div>
  </div>`;
}

function renderScheduleRows() {
  return state.tasks.slice(0, 4).map(task => `<div class="schedule-row"><div class="schedule-time"><strong>${esc(task.due)}</strong><span>${task.status === 'Completed' ? 'finished' : 'due'}</span></div><div class="schedule-icon ${task.priority.toLowerCase()}">${icon(task.title.includes('Generator') ? 'bolt' : task.title.includes('Lobby') ? 'building' : 'clipboard', 17)}</div><div class="schedule-copy"><strong>${esc(task.title)}</strong><span>${esc(task.location)} · ${esc(task.assignee)}</span></div>${statusBadge(task.status)}<button class="row-arrow" data-action="open-task" data-id="${task.id}" aria-label="Open ${esc(task.title)}">${icon('chevronRight', 16)}</button></div>`).join('');
}

function faultRow(fault) {
  return `<tr data-action="open-fault" data-id="${fault.id}"><td><div class="table-primary">${esc(fault.description)}</div><div class="table-secondary">${esc(fault.id)} · ${esc(fault.category)}</div></td><td>${esc(fault.location)}</td><td>${priorityBadge(fault.priority)}</td><td><div class="person-cell"><span class="avatar avatar-xs ${avatarTone(fault.assignedTo)}">${initials(fault.assignedTo)}</span>${esc(fault.assignedTo)}</div></td><td>${statusBadge(fault.status)}</td><td>${icon('chevronRight', 15, 'muted-icon')}</td></tr>`;
}

function avatarTone(name = '') {
  const tones = ['blue', 'purple', 'orange', 'green', 'rose'];
  return tones[name.length % tones.length];
}

function renderTaskCard(task) {
  const completed = task.items.filter(item => item.result).length;
  const percent = task.progress || (task.items.length ? Math.round((completed / task.items.length) * 100) : 0);
  return `<article class="task-card ${task.status.toLowerCase().replaceAll(' ', '-')}" data-action="open-task" data-id="${task.id}"><div class="task-card-top"><div class="task-code">${esc(task.code)}</div>${priorityBadge(task.priority)}</div><div class="task-card-title"><div class="task-type-icon ${task.priority.toLowerCase()}">${icon(task.title.includes('Generator') ? 'bolt' : task.title.includes('External') ? 'map' : 'clipboard', 18)}</div><div><h3>${esc(task.title)}</h3><p>${esc(task.scope)}</p></div></div><div class="task-meta"><span>${icon('map', 14)}${esc(task.area)}</span><span>${icon('clock', 14)}Due ${esc(task.due)}</span></div><div class="task-progress"><div class="progress-head"><span>${percent}% complete</span><span>${completed}/${task.items.length} items</span></div><div class="progress-track"><i style="width:${percent}%"></i></div></div><div class="task-card-footer"><div class="person-cell"><span class="avatar avatar-xs ${avatarTone(task.assignee)}">${initials(task.assignee)}</span><span>${esc(task.assignee)}</span></div>${task.status === 'Completed' ? statusBadge('Completed') : button(`${icon('play', 14)}<span>${task.status === 'In Progress' ? 'Continue' : 'Start inspection'}</span>`, 'open-task', 'primary small', `data-id="${task.id}"`)}</div></article>`;
}

function renderMyTasks() {
  const filter = (state.filters.task || '').toLowerCase();
  const taskList = state.tasks.filter(task => !filter || `${task.title} ${task.scope} ${task.area} ${task.assignee}`.toLowerCase().includes(filter));
  return `<div class="page tasks-page">
    ${pageHeader(`OPERATIONS · ${todayLong.toUpperCase()}`, 'My tasks', 'Keep today’s inspections moving. Tasks are generated automatically from active schedules.', `${button(`${icon('calendar', 16)}<span>Schedule view</span>`, 'schedule-view', 'secondary')} ${button(`${icon('plus', 16)}<span>Assign task</span>`, 'assign-task', 'primary')}`)}
    <div class="task-toolbar"><div class="segmented"><button class="selected">Today <span>10</span></button><button>This week <span>42</span></button><button>All assigned</button></div><div class="toolbar-filters"><label class="inline-search">${icon('search', 16)}<input data-filter="task" value="${esc(state.filters.task || '')}" placeholder="Search tasks" /></label><button class="filter-button" data-action="task-filter">${icon('filter', 16)}Filters<span class="filter-count">2</span></button></div></div>
    <div class="task-summary-strip"><div><span class="summary-dot blue"></span><strong>10</strong><span>assigned today</span></div><div><span class="summary-dot green"></span><strong>6</strong><span>completed</span></div><div><span class="summary-dot amber"></span><strong>3</strong><span>pending</span></div><div><span class="summary-dot red"></span><strong>1</strong><span>overdue</span></div><div class="summary-spacer"></div><span class="sync-label">${icon('refresh', 14)} Updated 2 min ago</span></div>
    <div class="tasks-layout"><div class="tasks-list"><div class="section-title-row"><div><h2>Assigned inspections</h2><span>${taskList.length} tasks in your view</span></div><select class="compact-select"><option>Sort: Due time</option><option>Sort: Priority</option><option>Sort: Status</option></select></div>${taskList.length ? taskList.map(renderTaskCard).join('') : `<div class="empty-state">${icon('search', 25)}<h3>No tasks found</h3><p>Try changing your search or filters.</p></div>`}</div><aside class="shift-card card"><div class="shift-heading"><div class="date-tile"><strong>10</strong><span>AUG</span></div><div><h3>Monday shift</h3><p>07:00 — 19:00 · 12 hours</p></div></div><div class="shift-progress"><div class="progress-head"><strong>Shift progress</strong><span>62%</span></div><div class="progress-track"><i style="width:62%"></i></div></div><div class="shift-stat"><span>${icon('clock', 16)}Time remaining</span><strong>6h 18m</strong></div><div class="shift-stat"><span>${icon('checkCircle', 16)}Inspections</span><strong>6 / 10</strong></div><div class="shift-stat"><span>${icon('alert', 16)}Faults raised</span><strong>2</strong></div><div class="shift-note">${icon('wifi', 16)} <div><strong>Offline ready</strong><span>Inspections will sync automatically when you reconnect.</span></div></div></aside></div>
  </div>`;
}

function groupedItems(items) {
  return items.reduce((groups, item) => { (groups[item.category] ||= []).push(item); return groups; }, {});
}

function resultButton(result, label, cls, item) {
  return `<button class="result-btn ${cls} ${item.result === result ? 'selected' : ''}" data-action="set-result" data-result="${result}" data-item-id="${item.id}">${result === 'Pass' ? icon('check', 15) : result === 'Fail' ? icon('x', 15) : result === 'Needs Attention' ? icon('alert', 15) : icon('minus', 15)}<span>${label}</span></button>`;
}

function renderInspection() {
  const task = getTask(state.selectedTaskId) || state.tasks[0];
  const groups = groupedItems(task.items);
  const answered = task.items.filter(item => item.result).length;
  const failed = task.items.filter(item => item.result === 'Fail').length;
  const pendingMandatory = task.items.filter(item => item.mandatory && !item.result).length;
  return `<div class="page inspection-page">
    <div class="inspection-topline"><button class="back-link" data-action="back-from-inspection">${icon('arrowLeft', 16)}Back to my tasks</button><span class="inspection-code">${esc(task.code)}</span><div class="inspection-top-actions">${statusBadge(task.status)}<button class="icon-button" data-action="more-actions" aria-label="More actions">${icon('more', 18)}</button></div></div>
    <div class="inspection-header"><div><div class="eyebrow">${esc(task.checklist)} · ${esc(task.area)}</div><h1>${esc(task.title)}</h1><p>${esc(task.location)} <span class="dot-divider">•</span> Assigned to <strong>${esc(task.assignee)}</strong> <span class="dot-divider">•</span> Due ${esc(task.due)}</p></div><div class="inspection-header-actions">${button(`${icon('save', 16)}<span>Save draft</span>`, 'save-inspection', 'secondary')} ${button(`${icon('checkCircle', 16)}<span>Submit inspection</span>`, 'submit-inspection', 'primary')}</div></div>
    <div class="inspection-progress card"><div class="inspection-progress-copy"><div class="progress-ring-small"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" class="ring-value" stroke-dasharray="${Math.max(1, Math.round((answered / task.items.length) * 113))} 113"/></svg><strong>${Math.round((answered / task.items.length) * 100)}%</strong></div><div><strong>Inspection progress</strong><span>${answered} of ${task.items.length} checklist items answered</span></div></div><div class="inspection-progress-stats"><span><i class="tiny-dot green"></i>${task.items.filter(item => item.result === 'Pass').length} Pass</span><span><i class="tiny-dot red"></i>${failed} Fail</span><span><i class="tiny-dot amber"></i>${task.items.filter(item => item.result === 'Needs Attention').length} Needs attention</span><span class="required-count">${pendingMandatory} required remaining</span></div></div>
    <div class="inspection-layout"><main class="inspection-items">${Object.entries(groups).map(([category, items]) => `<section class="checklist-group"><div class="checklist-group-heading"><div class="category-icon">${icon(category.includes('HVAC') ? 'bolt' : category.includes('Plumb') ? 'wrench' : category.includes('Safety') ? 'shield' : category.includes('Furniture') ? 'box' : 'list', 16)}</div><div><h2>${esc(category)}</h2><span>${items.length} checks · ${items.filter(i => i.result).length} answered</span></div><span class="category-complete">${items.filter(i => i.result === 'Pass').length}/${items.length} pass</span></div>${items.map((item, index) => renderInspectionItem(item, index)).join('')}</section>`).join('')}</main><aside class="inspection-side"><div class="card inspection-side-card"><h3>Inspection details</h3><div class="detail-list"><div><span>Area</span><strong>${esc(task.area)}</strong></div><div><span>Location</span><strong>${esc(task.location)}</strong></div><div><span>Scheduled</span><strong>${todayLong}</strong></div><div><span>Started</span><strong>${task.startedAt ? timeLabel(task.startedAt) : 'Not started'}</strong></div><div><span>Required items</span><strong>${task.items.filter(i => i.mandatory).length} mandatory</strong></div></div><div class="side-divider"></div><button class="report-fault-link" data-action="report-fault-from-inspection">${icon('alert', 16)}Report a fault manually</button></div><div class="card inspection-tip">${icon('shield', 19)}<div><strong>Safety first</strong><p>If you find an immediate risk to guests or colleagues, raise a Critical fault and notify the manager.</p></div></div>${failed ? `<div class="card failed-summary"><div class="failed-summary-title"><span class="warning-icon">${icon('alert', 15)}</span><strong>${failed} failed ${failed === 1 ? 'item' : 'items'}</strong></div><p>Fault details are required before this inspection can be submitted.</p><button data-action="review-faults">Review failed items ${icon('chevronRight', 14)}</button></div>` : ''}</aside></div>
  </div>`;
}

function renderInspectionItem(item, index) {
  const isFailed = item.result === 'Fail';
  return `<div class="inspection-item ${item.result ? 'answered' : ''} ${isFailed ? 'has-fail' : ''}"><div class="item-number">${String(index + 1).padStart(2, '0')}</div><div class="item-content"><div class="item-question"><div><strong>${esc(item.description)}</strong>${item.mandatory ? '<span class="mandatory">Required</span>' : ''}</div>${item.photo ? `<span class="photo-attached">${icon('camera', 13)}${esc(item.photo)}</span>` : ''}</div><div class="result-buttons">${resultButton('Pass', 'Pass', 'pass', item)}${resultButton('Fail', 'Fail', 'fail', item)}${resultButton('Needs Attention', 'Needs attention', 'attention', item)}${resultButton('N/A', 'N/A', 'na', item)}</div>${isFailed || item.result === 'Needs Attention' ? `<div class="item-followup"><textarea data-item-comment="${item.id}" placeholder="${isFailed ? 'Add a comment to describe the problem (required)' : 'Add a note or observation (optional)'}" rows="2">${esc(item.comment || '')}</textarea><label class="photo-upload">${icon('camera', 15)}<span>${item.photo ? 'Replace photo' : 'Add photo'}</span><input type="file" accept="image/*" data-item-photo="${item.id}" capture="environment" /></label>${isFailed && !item.faultCreated ? `<button class="inline-fault-button" data-action="report-item-fault" data-item-id="${item.id}">${icon('alert', 14)}Add fault details</button>` : item.faultCreated ? `<span class="fault-created">${icon('checkCircle', 14)} Fault details added</span>` : ''}</div>` : ''}</div></div>`;
}

function renderInspections() {
  const completed = state.tasks.filter(t => t.status === 'Completed').length;
  return `<div class="page inspections-page">${pageHeader('QUALITY CONTROL', 'Inspections', 'Review submitted inspections, exceptions and sign-offs across the property.', `${button(`${icon('download', 16)}<span>Export log</span>`, 'export-inspections', 'secondary')} ${button(`${icon('filter', 16)}<span>Filters</span>`, 'inspection-filter', 'secondary')}`)}<div class="inspection-kpis"><div class="mini-stat"><span class="mini-stat-icon blue">${icon('calendar', 17)}</span><div><strong>45</strong><span>Scheduled today</span></div></div><div class="mini-stat"><span class="mini-stat-icon green">${icon('checkCircle', 17)}</span><div><strong>${completed + 29}</strong><span>Completed today</span></div></div><div class="mini-stat"><span class="mini-stat-icon amber">${icon('clock', 17)}</span><div><strong>10</strong><span>Awaiting review</span></div></div><div class="mini-stat"><span class="mini-stat-icon red">${icon('alert', 17)}</span><div><strong>7</strong><span>With failed items</span></div></div></div><section class="card inspections-table-card"><div class="card-heading"><div><h2>Inspection log</h2><p>All completed and scheduled inspections</p></div><div class="table-tools"><label class="inline-search">${icon('search', 15)}<input placeholder="Search inspections" /></label><select class="compact-select"><option>All statuses</option><option>Completed</option><option>Pending</option><option>Overdue</option></select></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Inspection</th><th>Area / location</th><th>Technician</th><th>Scheduled</th><th>Progress</th><th>Status</th><th></th></tr></thead><tbody>${state.tasks.concat([{ id: 'hist-1', code: 'INSP-1020', title: 'Room 201 Preventive Check', location: 'Room 201', area: 'Guest Rooms', assignee: 'Maya Singh', due: '08 Aug', progress: 100, status: 'Completed', checklist: 'Guest Room Preventive Maintenance' }, { id: 'hist-2', code: 'INSP-1019', title: 'Pool Plant Check', location: 'Pool Plant', area: 'External Areas', assignee: 'Sarah Kim', due: '08 Aug', progress: 100, status: 'Completed', checklist: 'Pool Plant Preventive Maintenance' }]).map(inspectionLogRow).join('')}</tbody></table></div><div class="table-footer"><span>Showing 1–7 of 128 inspections</span><div class="pagination"><button disabled>${icon('chevronLeft', 15)}</button><button class="current">1</button><button>2</button><button>3</button><span>…</span><button>18</button><button>${icon('chevronRight', 15)}</button></div></div></section></div>`;
}

function inspectionLogRow(task) {
  return `<tr data-action="open-task" data-id="${task.id}"><td><div class="table-primary">${esc(task.title)}</div><div class="table-secondary">${esc(task.code)} · ${esc(task.checklist || 'Daily inspection')}</div></td><td>${esc(task.area)}<div class="table-secondary">${esc(task.location)}</div></td><td><div class="person-cell"><span class="avatar avatar-xs ${avatarTone(task.assignee)}">${initials(task.assignee)}</span>${esc(task.assignee)}</div></td><td>${esc(task.due || '10 Aug 2026')}</td><td><div class="table-progress"><span>${task.progress || 100}%</span><div class="progress-track"><i style="width:${task.progress || 100}%"></i></div></div></td><td>${statusBadge(task.status)}</td><td>${icon('chevronRight', 15, 'muted-icon')}</td></tr>`;
}

function renderChecklists() {
  const search = (state.filters.checklist || '').toLowerCase();
  const templates = state.checklists.filter(checklist => !search || `${checklist.name} ${checklist.area} ${checklist.category}`.toLowerCase().includes(search));
  return `<div class="page checklists-page">${pageHeader('CONFIGURATION · TEMPLATES', 'Checklist templates', 'Build repeatable inspection standards and control exactly when they run.', `${button(`${icon('calendar', 16)}<span>Schedule rules</span>`, 'schedule-rules', 'secondary')} ${button(`${icon('plus', 16)}<span>New checklist</span>`, 'new-checklist', 'primary')}`)}<div class="template-stats"><div><strong>${state.checklists.length}</strong><span>Templates</span></div><div><strong>${state.checklists.filter(c => c.active).length}</strong><span>Active schedules</span></div><div><strong>${state.checklists.reduce((sum, c) => sum + c.items, 0)}</strong><span>Checklist items</span></div><div><strong>7</strong><span>Running today</span></div></div><div class="template-toolbar"><div class="segmented"><button class="selected">All templates</button><button>Active</button><button>Drafts</button></div><label class="inline-search">${icon('search', 16)}<input data-filter="checklist" value="${esc(state.filters.checklist || '')}" placeholder="Search templates" /></label></div><div class="template-grid">${templates.length ? templates.map(renderChecklistCard).join('') : `<div class="empty-state">${icon('search', 25)}<h3>No templates found</h3><p>Try a checklist name, area or asset category.</p></div>`}</div></div>`;
}

function renderChecklistCard(checklist) {
  return `<article class="template-card"><div class="template-card-top"><span class="template-icon ${areaTone(checklist.area)}">${icon(checklist.category === 'Electrical' ? 'bolt' : checklist.category === 'Plumbing' ? 'wrench' : 'clipboard', 19)}</span><div class="template-status">${checklist.active ? '<span class="active-pip"></span>Active' : 'Draft'}</div><button class="more-button">${icon('more', 17)}</button></div><h3>${esc(checklist.name)}</h3><p>${esc(checklist.description)}</p><div class="template-tags"><span>${icon('map', 13)}${esc(checklist.area)}</span><span>${icon('calendar', 13)}${esc(checklist.frequency)}</span></div><div class="template-card-footer"><span><strong>${checklist.items}</strong> items</span><span>Updated ${esc(checklist.updated)}</span><button data-action="view-checklist" data-id="${checklist.id}">Open ${icon('chevronRight', 14)}</button></div></article>`;
}

function areaTone(area = '') {
  if (area.includes('Guest')) return 'blue';
  if (area.includes('Public')) return 'purple';
  if (area.includes('Plant')) return 'red';
  if (area.includes('External')) return 'green';
  return 'orange';
}

function renderAssets() {
  const search = (state.filters.asset || '').toLowerCase();
  const filtered = state.assets.filter(asset => !search || `${asset.assetCode} ${asset.name} ${asset.category} ${asset.room} ${asset.location}`.toLowerCase().includes(search));
  return `<div class="page assets-page">${pageHeader(`REGISTER · ${state.assets.length} ASSETS`, 'Asset register', 'Know what you have, where it is, and what condition it is in.', `${button(`${icon('download', 16)}<span>Export register</span>`, 'export-assets', 'secondary')} ${button(`${icon('plus', 16)}<span>Add asset</span>`, 'new-asset', 'primary')}`)}<div class="asset-overview"><div class="asset-overview-card"><div class="asset-overview-icon blue">${icon('box', 19)}</div><div><strong>${state.assets.length}</strong><span>Total assets</span></div><div class="asset-spark">▁▂▃▂▅▆▅▇</div></div><div class="asset-overview-card"><div class="asset-overview-icon green">${icon('checkCircle', 19)}</div><div><strong>${state.assets.filter(a => ['Excellent', 'Good'].includes(a.condition)).length + 330}</strong><span>Healthy assets</span></div><div class="positive-label">77%</div></div><div class="asset-overview-card"><div class="asset-overview-icon amber">${icon('clock', 19)}</div><div><strong>18</strong><span>Due this month</span></div><div class="asset-arrow">${icon('arrowUp', 15)} 12%</div></div><div class="asset-overview-card"><div class="asset-overview-icon red">${icon('alert', 19)}</div><div><strong>${state.assets.filter(a => ['Poor', 'Critical'].includes(a.condition)).length + 5}</strong><span>Need attention</span></div><div class="negative-label">Review</div></div></div><section class="card asset-table-card"><div class="card-heading"><div><h2>All registered assets</h2><p>QR-ready register with live condition and service dates</p></div><div class="table-tools"><label class="inline-search wide">${icon('search', 15)}<input data-filter="asset" value="${esc(state.filters.asset || '')}" placeholder="Search by asset, code or location" /></label><select class="compact-select"><option>All categories</option><option>HVAC</option><option>Electrical</option><option>Plumbing</option><option>Fire & Safety</option></select><button class="filter-button">${icon('filter', 15)}Filter</button></div></div><div class="table-wrap"><table class="data-table asset-table"><thead><tr><th>Asset</th><th>Category</th><th>Location</th><th>Condition</th><th>Status</th><th>Next service</th><th>QR</th><th></th></tr></thead><tbody>${filtered.slice(0, 14).map(assetRow).join('')}</tbody></table></div><div class="table-footer"><span>Showing ${Math.min(filtered.length, 14)} of ${filtered.length} assets</span><div class="pagination"><button disabled>${icon('chevronLeft', 15)}</button><button class="current">1</button><button>2</button><button>3</button><span>…</span><button>8</button><button>${icon('chevronRight', 15)}</button></div></div></section></div>`;
}

function assetRow(asset) {
  return `<tr data-action="view-asset" data-id="${asset.id}"><td><div class="asset-name-cell"><span class="asset-mini-icon ${areaTone(asset.location)}">${icon(asset.category === 'HVAC' ? 'bolt' : asset.category === 'Electrical' ? 'bolt' : asset.category === 'Plumbing' ? 'wrench' : 'box', 16)}</span><div><strong>${esc(asset.name)}</strong><small>${esc(asset.assetCode)}</small></div></div></td><td>${esc(asset.category)}</td><td><div>${esc(asset.room)}</div><div class="table-secondary">${esc(asset.location)}</div></td><td>${statusBadge(asset.condition)}</td><td>${asset.status === 'Operational' ? statusBadge('Operational', 'success') : statusBadge(asset.status, 'warning')}</td><td>${dateLabel(asset.nextService)}</td><td><button class="qr-button" data-action="show-qr" data-id="${asset.id}" aria-label="Show QR code">${icon('qr', 19)}</button></td><td>${icon('chevronRight', 15, 'muted-icon')}</td></tr>`;
}

function renderRooms() {
  const search = (state.filters.room || '').toLowerCase();
  const filtered = state.rooms.filter(room => !search || `${room.roomNumber} ${room.roomType}`.toLowerCase().includes(search));
  return `<div class="page rooms-page">${pageHeader('ROOMS · 20 INVENTORY UNITS', 'Guest rooms', 'Room-by-room visibility for inspections, assets and recurring issues.', `${button(`${icon('download', 16)}<span>Export rooms</span>`, 'export-rooms', 'secondary')} ${button(`${icon('plus', 16)}<span>Add room</span>`, 'new-room', 'primary')}`)}<div class="room-summary"><div><span class="summary-icon green">${icon('checkCircle', 18)}</span><div><strong>14</strong><span>Inspected today</span></div></div><div><span class="summary-icon amber">${icon('clock', 18)}</span><div><strong>4</strong><span>Pending inspection</span></div></div><div><span class="summary-icon red">${icon('alert', 18)}</span><div><strong>2</strong><span>Needs attention</span></div></div><div><span class="summary-icon blue">${icon('box', 18)}</span><div><strong>100</strong><span>Room assets</span></div></div></div><div class="room-toolbar"><div class="segmented"><button class="selected">All rooms <span>20</span></button><button>Needs attention <span>2</span></button><button>Pending <span>4</span></button></div><label class="inline-search">${icon('search', 16)}<input data-filter="room" value="${esc(state.filters.room || '')}" placeholder="Search room number or type" /></label></div><div class="room-grid">${filtered.map(renderRoomCard).join('')}</div></div>`;
}

function renderRoomCard(room) {
  const tone = room.status === 'Attention' ? 'attention' : room.status === 'Pending' ? 'pending' : 'inspected';
  return `<article class="room-card" data-action="view-room" data-id="${room.id}"><div class="room-card-top"><div class="room-number">${esc(room.roomNumber)}</div>${statusBadge(room.status, tone === 'inspected' ? 'success' : tone === 'attention' ? 'warning' : 'neutral')}<button class="more-button">${icon('more', 16)}</button></div><div class="room-type">${esc(room.roomType)}</div><div class="room-floor">${esc(room.floor)} <span>·</span> ${room.assets} assets</div><div class="room-footer"><span>${icon('calendar', 13)}Last inspection</span><strong>${dateLabel(room.lastInspection)}</strong></div><div class="room-footer"><span>${icon('box', 13)}Open items</span><strong class="${room.status === 'Attention' ? 'text-danger' : ''}">${room.status === 'Attention' ? '2 faults' : room.status === 'Pending' ? 'Due today' : 'None'}</strong></div></article>`;
}

function renderAreas() {
  return `<div class="page areas-page">${pageHeader('PROPERTY MAP · 5 ZONES', 'Hotel areas', 'Organise rooms, public spaces and plant areas into clear maintenance zones.', `${button(`${icon('map', 16)}<span>View floor plan</span>`, 'floor-plan', 'secondary')} ${button(`${icon('plus', 16)}<span>Add area</span>`, 'new-area', 'primary')}`)}<div class="area-banner"><div class="area-banner-icon">${icon('building', 23)}</div><div><strong>Aster House London</strong><span>Guest rooms, guest-facing spaces and engineering infrastructure</span></div><div class="area-banner-stats"><span><strong>59</strong> sub-areas</span><span><strong>${state.assets.length + 94}</strong> assets mapped</span></div></div><div class="area-grid">${state.areas.map(renderAreaCard).join('')}</div><section class="card area-list-card"><div class="card-heading"><div><h2>Area directory</h2><p>All operational spaces in the property</p></div><label class="inline-search">${icon('search', 15)}<input placeholder="Find an area" /></label></div><div class="area-directory">${['Hotel Lobby', 'Reception', 'Restaurant', 'Kitchen', 'Laundry', 'Generator Room', 'HVAC Plant Room', 'Car Park', 'Garden', 'Swimming Pool'].map((name, i) => `<div class="directory-item"><span class="directory-icon ${areaTone(name)}">${icon(name.includes('Room') || name === 'Kitchen' ? 'wrench' : name === 'Car Park' || name === 'Garden' ? 'map' : 'building', 15)}</span><div><strong>${name}</strong><small>${i < 3 ? 'Public Areas' : i < 5 ? 'Back of House' : i < 7 ? 'Plant / Engineering' : 'External Areas'}</small></div><span class="directory-assets">${[12, 8, 18, 22, 14, 9, 7, 16, 11, 10][i]} assets</span>${icon('chevronRight', 15, 'muted-icon')}</div>`).join('')}</div></section></div>`;
}

function renderAreaCard(area) {
  return `<article class="area-card ${area.color}"><div class="area-card-header"><span class="area-big-icon">${icon(area.type === 'Guest Rooms' ? 'door' : area.type === 'Plant / Engineering' ? 'wrench' : area.type === 'External Areas' ? 'map' : 'building', 22)}</span><button class="more-button">${icon('more', 17)}</button></div><h3>${esc(area.name)}</h3><p>${esc(area.type)}</p><div class="area-card-stats"><div><strong>${area.count}</strong><span>spaces</span></div><div><strong>${area.assets}</strong><span>assets</span></div><div class="area-fault-stat"><strong>${area.openFaults}</strong><span>open faults</span></div></div><button class="area-open" data-action="open-area" data-id="${area.id}">Open area ${icon('chevronRight', 14)}</button></article>`;
}

function renderFaults() {
  const open = state.faults.filter(f => !['Closed', 'Verified'].includes(f.status));
  const critical = state.faults.filter(f => f.priority === 'Critical' && !['Closed', 'Verified'].includes(f.status));
  const search = (state.filters.fault || '').toLowerCase();
  const filtered = state.faults.filter(fault => !search || `${fault.id} ${fault.description} ${fault.location} ${fault.assignedTo}`.toLowerCase().includes(search));
  return `<div class="page faults-page">${pageHeader('ISSUES · LIVE REGISTER', 'Fault management', 'Triage reported issues, assign corrective action and keep the property safe.', `${button(`${icon('download', 16)}<span>Export faults</span>`, 'export-faults', 'secondary')} ${button(`${icon('plus', 16)}<span>Report fault</span>`, 'new-fault', 'primary')}`)}<div class="fault-kpis"><div class="fault-kpi critical"><div>${icon('alert', 18)}</div><span><strong>${critical.length}</strong>Critical open</span><small>Needs immediate action</small></div><div class="fault-kpi high"><div>${icon('bolt', 18)}</div><span><strong>${open.filter(f => f.priority === 'High').length}</strong>High priority</span><small>Due within 48 hours</small></div><div class="fault-kpi neutral"><div>${icon('clock', 18)}</div><span><strong>${open.length}</strong>Open issues</span><small>Across 5 areas</small></div><div class="fault-kpi green"><div>${icon('checkCircle', 18)}</div><span><strong>86%</strong>Resolution rate</span><small>Last 30 days</small></div></div><div class="fault-tabs"><button class="active">Open faults <span>${open.length}</span></button><button>All faults <span>${state.faults.length}</span></button><button>Awaiting approval <span>2</span></button><button>Recurring issues <span>4</span></button><label class="inline-search">${icon('search', 15)}<input data-filter="fault" value="${esc(state.filters.fault || '')}" placeholder="Search faults" /></label></div><section class="card faults-table-card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Fault</th><th>Area / asset</th><th>Reported</th><th>Priority</th><th>Assigned to</th><th>Due date</th><th>Status</th><th></th></tr></thead><tbody>${filtered.map(faultTableRow).join('')}</tbody></table></div><div class="table-footer"><span>Showing ${filtered.length} faults</span><div class="pagination"><button class="current">1</button><button>2</button><button>3</button><button>${icon('chevronRight', 15)}</button></div></div></section><div class="recurring-callout"><div class="recurring-icon">${icon('refresh', 20)}</div><div><strong>Recurring asset issues detected</strong><p>Room 205 has had <b>5 HVAC faults</b> in the last 90 days. Consider a replacement review.</p></div><button data-action="recurring-report">View recurring report ${icon('chevronRight', 14)}</button></div></div>`;
}

function faultTableRow(fault) {
  return `<tr data-action="open-fault" data-id="${fault.id}"><td><div class="fault-id">${esc(fault.id)}</div><div class="table-primary">${esc(fault.description)}</div><div class="table-secondary">${esc(fault.category)}</div></td><td><div class="table-primary">${esc(fault.location)}</div><div class="table-secondary">${esc(fault.asset)}</div></td><td><div>${dateLabel(fault.reportedAt?.slice(0, 10))}</div><div class="table-secondary">${timeLabel(fault.reportedAt)}</div></td><td>${priorityBadge(fault.priority)}</td><td><div class="person-cell"><span class="avatar avatar-xs ${avatarTone(fault.assignedTo)}">${initials(fault.assignedTo)}</span><span>${esc(fault.assignedTo)}</span></div></td><td>${dateLabel(fault.dueDate)}</td><td>${statusBadge(fault.status)}</td><td>${icon('chevronRight', 15, 'muted-icon')}</td></tr>`;
}

function renderPreventive() {
  return `<div class="page preventive-page">${pageHeader('PLANNED WORK · PREVENTIVE CARE', 'Preventive maintenance', 'Stay ahead of breakdowns with running-hours, calendar and condition-based service plans.', `${button(`${icon('download', 16)}<span>Export schedule</span>`, 'export-pm', 'secondary')} ${button(`${icon('plus', 16)}<span>New plan</span>`, 'new-pm', 'primary')}`)}<div class="pm-kpis"><div class="pm-kpi"><span class="pm-icon blue">${icon('calendar', 19)}</span><div><strong>24</strong><span>Active plans</span></div><small>+3 this month</small></div><div class="pm-kpi"><span class="pm-icon green">${icon('checkCircle', 19)}</span><div><strong>92%</strong><span>On-time completion</span></div><small class="green-text">+4.8%</small></div><div class="pm-kpi"><span class="pm-icon amber">${icon('clock', 19)}</span><div><strong>18</strong><span>Due this month</span></div><small>6 due this week</small></div><div class="pm-kpi"><span class="pm-icon purple">${icon('bolt', 19)}</span><div><strong>4,820 h</strong><span>Tracked running hours</span></div><small>Across 6 plant assets</small></div></div><div class="pm-layout"><section class="card pm-schedule-card"><div class="card-heading"><div><h2>Upcoming preventive work</h2><p>Scheduled service in the next 30 days</p></div><div class="table-tools"><select class="compact-select"><option>All assets</option><option>Plant room</option><option>Guest rooms</option></select><button class="filter-button">${icon('filter', 15)}Filter</button></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Maintenance plan</th><th>Asset</th><th>Trigger</th><th>Due</th><th>Assigned to</th><th>Status</th><th></th></tr></thead><tbody>${pmRows().join('')}</tbody></table></div></section><aside class="card pm-health-card"><div class="card-heading"><div><h2>Plan health</h2><p>Completion by frequency</p></div></div><div class="pm-bars"><div><div><span>Daily</span><strong>96%</strong></div><div class="bar-track"><i style="width:96%"></i></div></div><div><div><span>Weekly</span><strong>91%</strong></div><div class="bar-track"><i style="width:91%"></i></div></div><div><div><span>Monthly</span><strong>84%</strong></div><div class="bar-track"><i style="width:84%"></i></div></div><div><div><span>Quarterly</span><strong>78%</strong></div><div class="bar-track"><i style="width:78%"></i></div></div></div><div class="pm-next"><span class="pm-next-icon">${icon('bolt', 16)}</span><div><strong>Next due</strong><span>Generator 1 · in 2 days</span></div><button data-action="view-asset" data-id="asset-plant-1">View</button></div></aside></div><section class="card running-hours"><div class="card-heading"><div><h2>Running-hours monitoring</h2><p>Assets with usage-based maintenance triggers</p></div><button class="quiet-button">Configure meters ${icon('chevronRight', 15)}</button></div><div class="meter-grid"><div class="meter-card"><div class="meter-top"><span class="meter-icon red">${icon('bolt', 16)}</span><div><strong>Diesel Generator 1</strong><span>PLT-001 · Generator Room</span></div><status>${statusBadge('Due soon', 'warning')}</status></div><div class="meter-progress"><div><span>2,438 / 2,500 h</span><strong>97.5%</strong></div><div class="progress-track"><i style="width:97.5%"></i></div></div><small>62 running hours remaining · Due 12 Aug 2026</small></div><div class="meter-card"><div class="meter-top"><span class="meter-icon blue">${icon('bolt', 16)}</span><div><strong>Diesel Generator 2</strong><span>PLT-002 · Generator Room</span></div><status>${statusBadge('On track', 'success')}</status></div><div class="meter-progress"><div><span>1,820 / 2,500 h</span><strong>72.8%</strong></div><div class="progress-track"><i style="width:72.8%"></i></div></div><small>680 running hours remaining · Estimated 4 weeks</small></div></div></section></div>`;
}

function pmRows() {
  const rows = [
    ['Generator 1 · 250-hour service', 'Diesel Generator 1', 'Running hours · 2,500 h', '12 Aug 2026', 'Peter Walsh', 'Due soon', 'warning'],
    ['Room AC filter clean · Floor 2', '10 × Split AC units', 'Monthly · Calendar', '15 Aug 2026', 'John Carter', 'Scheduled', 'info'],
    ['Fire safety equipment inspection', 'Fire Alarm Panel + 24 assets', 'Quarterly · Calendar', '01 Sep 2026', 'Sarah Kim', 'Scheduled', 'info'],
    ['Main chiller service', 'Main Chiller · PLT-003', 'Monthly · Calendar', '05 Sep 2026', 'Maya Singh', 'Scheduled', 'info'],
  ];
  return rows.map(row => `<tr><td><div class="table-primary">${row[0]}</div><div class="table-secondary">Preventive maintenance</div></td><td>${row[1]}</td><td>${row[2]}</td><td><strong>${row[3]}</strong></td><td><div class="person-cell"><span class="avatar avatar-xs ${avatarTone(row[4])}">${initials(row[4])}</span>${row[4]}</div></td><td>${statusBadge(row[5], row[6])}</td><td>${icon('chevronRight', 15, 'muted-icon')}</td></tr>`).join('');
}

function renderReports() {
  const openCount = state.faults.filter(f => !['Closed', 'Verified'].includes(f.status)).length;
  return `<div class="page reports-page">${pageHeader('INSIGHTS · ENGINEERING PERFORMANCE', 'Reports', 'Turn inspection data into clear decisions for operations and ownership.', `${button(`${icon('printer', 16)}<span>PDF / print</span>`, 'print-report', 'secondary')} ${button(`${icon('download', 16)}<span>Export Excel</span>`, 'export-report-excel', 'secondary')} ${button(`${icon('download', 16)}<span>Export CSV</span>`, 'export-report', 'primary')}`)}<section class="report-builder card"><div class="report-builder-title"><div class="report-file-icon">${icon('file', 21)}</div><div><h2>Maintenance performance report</h2><p>Choose a reporting window and dimensions to generate a live summary.</p></div></div><div class="report-filters"><label><span>Report type</span><select><option>Monthly engineering report</option><option>Weekly maintenance report</option><option>Daily maintenance report</option></select></label><label><span>Date range</span><div class="date-input">${icon('calendar', 15)}<input type="text" value="01 Aug 2026 — 10 Aug 2026" /></div></label><label><span>Area</span><select><option>All areas</option><option>Guest Rooms</option><option>Public Areas</option><option>Plant / Engineering</option></select></label><label><span>Technician</span><select><option>All technicians</option><option>John Carter</option><option>Sarah Kim</option></select></label><button class="btn primary generate-report" data-action="generate-report">${icon('refresh', 15)}Generate</button></div></section><div class="report-kpis"><div><span class="report-kpi-icon blue">${icon('clipboard', 17)}</span><strong>342</strong><small>Total inspections</small><em class="positive">+8.4%</em></div><div><span class="report-kpi-icon green">${icon('checkCircle', 17)}</span><strong>91.2%</strong><small>Completion rate</small><em class="positive">+3.1%</em></div><div><span class="report-kpi-icon amber">${icon('alert', 17)}</span><strong>27</strong><small>Faults reported</small><em class="negative">+4.6%</em></div><div><span class="report-kpi-icon purple">${icon('clock', 17)}</span><strong>18.4h</strong><small>Avg. resolution time</small><em class="positive">-12.8%</em></div></div><div class="report-chart-grid"><section class="card report-trend"><div class="card-heading"><div><h2>Inspection performance</h2><p>Completion and pass rate · August 2026</p></div><div class="chart-legend"><span><i class="legend-line teal"></i>Completion</span><span><i class="legend-line navy"></i>Pass rate</span></div></div><div class="report-line-chart"><svg viewBox="0 0 760 220" preserveAspectRatio="none"><path class="chart-grid-line" d="M0 20H760M0 65H760M0 110H760M0 155H760M0 200H760"/><path class="report-area-teal" d="M0 118 C55 102 75 130 126 93 S190 105 238 86 S300 111 350 68 S418 93 470 63 S530 78 578 45 S650 69 760 30 V200 H0 Z"/><path class="report-path teal" d="M0 118 C55 102 75 130 126 93 S190 105 238 86 S300 111 350 68 S418 93 470 63 S530 78 578 45 S650 69 760 30"/><path class="report-path navy" d="M0 145 C55 132 76 149 126 121 S194 140 238 110 S300 128 350 102 S420 123 470 94 S530 108 578 80 S650 98 760 62"/></svg><div class="report-x-labels"><span>01 Aug</span><span>03 Aug</span><span>05 Aug</span><span>07 Aug</span><span>09 Aug</span></div></div></section><section class="card report-area"><div class="card-heading"><div><h2>Failures by area</h2><p>Where attention is needed</p></div><button class="more-button">${icon('more', 17)}</button></div><div class="area-failure-list"><div><div class="area-failure-label"><span class="area-dot blue"></span><span>Guest Rooms</span><strong>42%</strong></div><div class="bar-track"><i style="width:42%" class="fill-blue"></i></div></div><div><div class="area-failure-label"><span class="area-dot red"></span><span>Plant / Engineering</span><strong>26%</strong></div><div class="bar-track"><i style="width:26%" class="fill-red"></i></div></div><div><div class="area-failure-label"><span class="area-dot purple"></span><span>Public Areas</span><strong>18%</strong></div><div class="bar-track"><i style="width:18%" class="fill-purple"></i></div></div><div><div class="area-failure-label"><span class="area-dot green"></span><span>External Areas</span><strong>9%</strong></div><div class="bar-track"><i style="width:9%" class="fill-green"></i></div></div><div><div class="area-failure-label"><span class="area-dot orange"></span><span>Back of House</span><strong>5%</strong></div><div class="bar-track"><i style="width:5%" class="fill-orange"></i></div></div></div></section></div><section class="card report-table"><div class="card-heading"><div><h2>Technician performance</h2><p>Completed inspections and pass rate for the selected period</p></div><button class="quiet-button" data-action="export-technicians">Export detail ${icon('download', 14)}</button></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Technician</th><th>Assigned</th><th>Completed</th><th>Completion</th><th>Pass rate</th><th>Faults raised</th><th></th></tr></thead><tbody>${[['John Carter', '68', '64', '94%', '93%', '6'], ['Sarah Kim', '61', '59', '97%', '96%', '4'], ['Peter Walsh', '58', '52', '90%', '88%', '8'], ['Liam Okafor', '54', '49', '91%', '91%', '5'], ['Maya Singh', '47', '43', '91%', '95%', '4']].map((r, i) => `<tr><td><div class="person-cell"><span class="avatar ${avatarTone(r[0])}">${initials(r[0])}</span><div><strong>${r[0]}</strong><small>Engineering technician</small></div></div></td><td>${r[1]}</td><td>${r[2]}</td><td><div class="table-progress"><span>${r[3]}</span><div class="progress-track"><i style="width:${parseInt(r[3])}%"></i></div></div></td><td><strong class="text-success">${r[4]}</strong></td><td>${r[5]}</td><td>${icon('chevronRight', 15, 'muted-icon')}</td></tr>`).join('')}</tbody></table></div></section><div class="report-footer-note">${icon('shield', 15)} Report data is based on live inspection, fault and maintenance records. Last updated 10 Aug 2026 at 10:02.</div></div>`;
}

function renderUsers() {
  return `<div class="page users-page">${pageHeader('ADMINISTRATION · ACCESS CONTROL', 'Users & roles', 'Manage the people who keep the property running and control what they can change.', `${button(`${icon('download', 16)}<span>Export users</span>`, 'export-users', 'secondary')} ${button(`${icon('plus', 16)}<span>Invite user</span>`, 'new-user', 'primary')}`)}<div class="role-cards"><div><span class="role-icon navy">${icon('shield', 18)}</span><strong>1</strong><span>Administrator</span><small>Full system access</small></div><div><span class="role-icon purple">${icon('settings', 18)}</span><strong>1</strong><span>Maintenance manager</span><small>Operations & approvals</small></div><div><span class="role-icon blue">${icon('wrench', 18)}</span><strong>5</strong><span>Technicians</span><small>Assigned work only</small></div><div><span class="role-icon gray">${icon('users', 18)}</span><strong>7</strong><span>Active users</span><small>Across 2 departments</small></div></div><section class="card users-table-card"><div class="card-heading"><div><h2>Team directory</h2><p>Active users and role assignments</p></div><div class="table-tools"><label class="inline-search">${icon('search', 15)}<input placeholder="Search team" /></label><select class="compact-select"><option>All roles</option><option>Technician</option><option>Manager</option></select></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>User</th><th>Role</th><th>Department</th><th>Access</th><th>Last active</th><th>Status</th><th></th></tr></thead><tbody>${state.staff.map((user, i) => `<tr><td><div class="person-cell"><span class="avatar ${avatarTone(user.name)}">${esc(user.initials || initials(user.name))}</span><div><strong>${esc(user.name)}</strong><small>${esc(user.email)}</small></div></div></td><td>${esc(user.role)}</td><td>${esc(user.department)}</td><td>${user.role === 'Administrator' ? 'All properties' : user.role === 'Maintenance Manager' ? 'Engineering' : 'Assigned tasks'}</td><td>${i === 0 ? 'Just now' : `${i + 1} min ago`}</td><td>${statusBadge(user.status, 'success')}</td><td>${icon('more', 17, 'muted-icon')}</td></tr>`).join('')}</tbody></table></div></section><section class="permission-preview"><div class="permission-title"><span>${icon('shield', 18)}</span><div><strong>Role permissions</strong><p>Technicians can complete inspections and report faults, but cannot edit master checklists or system settings.</p></div><button data-action="permissions">View matrix ${icon('chevronRight', 14)}</button></div></section></div>`;
}

function renderSettings() {
  return `<div class="page settings-page">${pageHeader('ADMINISTRATION · SYSTEM CONTROL', 'Settings', 'Configure the property, maintenance rules and notification behaviour.', `${button(`${icon('refresh', 16)}<span>Reset demo data</span>`, 'reset-data', 'secondary')} ${button(`${icon('check', 16)}<span>Save changes</span>`, 'save-settings', 'primary')}`)}<div class="settings-layout"><aside class="settings-nav card"><button class="active">${icon('building', 16)}Hotel settings</button><button>${icon('users', 16)}Users & roles</button><button>${icon('wrench', 16)}Maintenance settings</button><button>${icon('calendar', 16)}Scheduling</button><button>${icon('bell', 16)}Notifications</button><button>${icon('shield', 16)}Audit trail</button></aside><div class="settings-content"><section class="card settings-section"><div class="settings-section-heading"><div class="settings-section-icon blue">${icon('building', 18)}</div><div><h2>Hotel settings</h2><p>Property details appear on exported reports and notifications.</p></div></div><div class="form-grid"><label class="form-field full"><span>Hotel name</span><input data-setting="hotelName" value="${esc(state.settings.hotelName)}" /></label><label class="form-field"><span>Address</span><input value="14 Ashford Lane, London" /></label><label class="form-field"><span>Contact phone</span><input value="+44 20 7946 0100" /></label><label class="form-field"><span>Engineering email</span><input value="engineering@asterhouse.com" /></label><label class="form-field"><span>Timezone</span><select><option>Europe / London (UTC+1)</option><option>UTC</option></select></label></div></section><section class="card settings-section"><div class="settings-section-heading"><div class="settings-section-icon purple">${icon('calendar', 18)}</div><div><h2>Maintenance scheduling</h2><p>Default working hours used to generate inspection tasks.</p></div></div><div class="form-grid"><label class="form-field"><span>Working hours start</span><input type="time" data-setting="workStart" value="${state.settings.workStart}" /></label><label class="form-field"><span>Working hours end</span><input type="time" data-setting="workEnd" value="${state.settings.workEnd}" /></label><label class="form-field"><span>Default frequency</span><select data-setting="defaultFrequency"><option ${state.settings.defaultFrequency === 'Daily' ? 'selected' : ''}>Daily</option><option ${state.settings.defaultFrequency === 'Weekly' ? 'selected' : ''}>Weekly</option><option>Monthly</option></select></label><div class="working-days"><span>Working days</span><div>${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => `<button class="day-chip ${i < 5 ? 'selected' : ''}">${day}</button>`).join('')}</div></div></div></section><section class="card settings-section"><div class="settings-section-heading"><div class="settings-section-icon amber">${icon('bell', 18)}</div><div><h2>Notifications</h2><p>Keep managers informed about safety and service exceptions.</p></div></div><div class="toggle-list"><div><div><strong>Critical fault alerts</strong><span>Notify the maintenance manager immediately.</span></div><button class="toggle on" data-action="toggle-setting"><i></i></button></div><div><div><strong>Overdue inspection reminders</strong><span>Send an in-app reminder at 10:00 and 16:00.</span></div><button class="toggle on" data-action="toggle-setting"><i></i></button></div><div><div><strong>Upcoming preventive maintenance</strong><span>Notify managers 3 days before the due date.</span></div><button class="toggle on" data-action="toggle-setting"><i></i></button></div></div></section><div class="audit-preview card"><div class="card-heading"><div><h2>Recent audit activity</h2><p>Important changes are immutable and always timestamped.</p></div><button class="quiet-button" data-action="view-audit">View full audit trail ${icon('chevronRight', 15)}</button></div>${state.audit.slice(0, 3).map(entry => `<div class="audit-row"><span class="avatar avatar-xs ${avatarTone(entry.user)}">${initials(entry.user)}</span><div><strong>${esc(entry.user)}</strong> ${esc(entry.action)} <b>${esc(entry.entity)}</b><small>${esc(entry.time)}</small></div></div>`).join('')}</div></div></div></div>`;
}

function renderSearchResults() {
  const query = state.filters.global.trim().toLowerCase();
  if (!query) return '';
  const rooms = state.rooms.filter(room => room.roomNumber.toLowerCase().includes(query)).slice(0, 3);
  const assets = state.assets.filter(asset => `${asset.assetCode} ${asset.name} ${asset.room}`.toLowerCase().includes(query)).slice(0, 4);
  const faults = state.faults.filter(fault => `${fault.id} ${fault.description} ${fault.location}`.toLowerCase().includes(query)).slice(0, 3);
  const people = state.staff.filter(user => `${user.name} ${user.role} ${user.department}`.toLowerCase().includes(query)).slice(0, 2);
  const templates = state.checklists.filter(checklist => `${checklist.name} ${checklist.area}`.toLowerCase().includes(query)).slice(0, 2);
  const areas = state.areas.filter(area => `${area.name} ${area.type}`.toLowerCase().includes(query)).slice(0, 2);
  const resultCount = rooms.length + assets.length + faults.length + people.length + templates.length + areas.length;
  if (!resultCount) return `<div class="search-overlay"><div class="search-empty">${icon('search', 22)}<strong>No matches for “${esc(state.filters.global)}”</strong><span>Try a room number, asset code or fault description.</span></div></div>`;
  return `<div class="search-overlay"><div class="search-result-head"><strong>Search results</strong><span>${resultCount} matches</span></div>${rooms.length ? `<div class="search-result-group"><small>ROOMS</small>${rooms.map(r => `<button data-action="view-room" data-id="${r.id}">${icon('door', 16)}<span><strong>Room ${r.roomNumber}</strong><small>${r.roomType}</small></span>${icon('chevronRight', 15)}</button>`).join('')}</div>` : ''}${assets.length ? `<div class="search-result-group"><small>ASSETS</small>${assets.map(a => `<button data-action="view-asset" data-id="${a.id}">${icon('box', 16)}<span><strong>${esc(a.name)}</strong><small>${esc(a.assetCode)} · ${esc(a.room)}</small></span>${icon('chevronRight', 15)}</button>`).join('')}</div>` : ''}${faults.length ? `<div class="search-result-group"><small>FAULTS</small>${faults.map(f => `<button data-action="open-fault" data-id="${f.id}">${icon('alert', 16)}<span><strong>${esc(f.description)}</strong><small>${esc(f.id)} · ${esc(f.location)}</small></span>${icon('chevronRight', 15)}</button>`).join('')}</div>` : ''}${people.length ? `<div class="search-result-group"><small>TEAM</small>${people.map(user => `<button data-route="users">${icon('user', 16)}<span><strong>${esc(user.name)}</strong><small>${esc(user.role)} · ${esc(user.department)}</small></span>${icon('chevronRight', 15)}</button>`).join('')}</div>` : ''}${templates.length ? `<div class="search-result-group"><small>CHECKLISTS</small>${templates.map(checklist => `<button data-action="view-checklist" data-id="${checklist.id}">${icon('clipboard', 16)}<span><strong>${esc(checklist.name)}</strong><small>${esc(checklist.area)} · ${esc(checklist.frequency)}</small></span>${icon('chevronRight', 15)}</button>`).join('')}</div>` : ''}${areas.length ? `<div class="search-result-group"><small>AREAS</small>${areas.map(area => `<button data-route="areas">${icon('map', 16)}<span><strong>${esc(area.name)}</strong><small>${esc(area.type)} · ${area.count} spaces</small></span>${icon('chevronRight', 15)}</button>`).join('')}</div>` : ''}</div>`;
}

function renderPage() {
  if (state.route === 'dashboard') return renderDashboard();
  if (state.route === 'my-tasks') return renderMyTasks();
  if (state.route === 'inspection') return renderInspection();
  if (state.route === 'inspections') return renderInspections();
  if (state.route === 'checklists') return renderChecklists();
  if (state.route === 'assets') return renderAssets();
  if (state.route === 'rooms') return renderRooms();
  if (state.route === 'areas') return renderAreas();
  if (state.route === 'faults') return renderFaults();
  if (state.route === 'preventive') return renderPreventive();
  if (state.route === 'reports') return renderReports();
  if (state.route === 'users') return renderUsers();
  if (state.route === 'settings') return renderSettings();
  return renderDashboard();
}

function renderNotifications() {
  return `<div class="notification-panel"><div class="notification-head"><div><h3>Notifications</h3><span>${getUnreadCount()} unread</span></div><button data-action="mark-notifications">Mark all read</button></div><div class="notification-list">${state.notifications.map(n => `<button class="notification-row ${n.unread ? 'unread' : ''}" data-action="notification-item"><span class="notification-icon ${n.tone}">${icon(n.icon, 16)}</span><span><strong>${esc(n.title)}</strong><small>${esc(n.text)}</small><em>${esc(n.time)}</em></span>${n.unread ? '<i class="unread-dot"></i>' : ''}</button>`).join('')}</div><button class="notification-footer" data-route="faults">View all notifications ${icon('chevronRight', 14)}</button></div>`;
}

function modalShell(title, subtitle, body, width = '') {
  return `<div class="modal-backdrop" data-action="close-modal"><section class="modal ${width}" data-modal-content><div class="modal-head"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div><button class="icon-button" data-action="close-modal" aria-label="Close">${icon('x', 19)}</button></div>${body}</section></div>`;
}

function selectOptions(options, selected = '') {
  return options.map(option => `<option ${option === selected ? 'selected' : ''}>${esc(option)}</option>`).join('');
}

function renderModal() {
  if (!state.modal) return '';
  const m = state.modal;
  if (m.type === 'notifications') return `<div class="panel-backdrop" data-action="close-modal">${renderNotifications()}</div>`;
  if (m.type === 'help') return modalShell('Need a hand?', 'Quick guidance for the engineering suite', `<div class="help-grid"><div><span>${icon('clipboard', 19)}</span><strong>Inspection workflow</strong><p>Open My tasks, select an inspection and answer each required item before submitting.</p></div><div><span>${icon('alert', 19)}</span><strong>Fault escalation</strong><p>Failing an item opens fault details. Critical faults notify the manager immediately.</p></div><div><span>${icon('wifi', 19)}</span><strong>Offline ready</strong><p>Drafts save on this device and sync when your connection returns.</p></div><div><span>${icon('file', 19)}</span><strong>Reports</strong><p>Reports use live inspection, fault and asset records and can be exported to CSV.</p></div></div><div class="modal-actions"><button class="btn primary" data-action="close-modal">Got it</button></div>`);
  if (m.type === 'fault') return renderFaultModal(m);
  if (m.type === 'new-asset') return modalShell('Add asset', 'Create a QR-ready record for a hotel asset', `<form data-form="asset"><div class="form-grid"><label class="form-field full"><span>Asset name</span><input name="name" required placeholder="e.g. Split AC · Room 206" /></label><label class="form-field"><span>Asset category</span><select name="category">${selectOptions(['HVAC', 'Electrical', 'Plumbing', 'Fire & Safety', 'Hotel Room', 'Security'])}</select></label><label class="form-field"><span>Asset type</span><input name="type" placeholder="e.g. Wall-mounted AC" /></label><label class="form-field"><span>Location / area</span><select name="location">${selectOptions(['Guest Rooms', 'Public Areas', 'Back of House', 'Plant / Engineering', 'External Areas'])}</select></label><label class="form-field"><span>Room or area</span><input name="room" required placeholder="e.g. Room 206" /></label><label class="form-field"><span>Manufacturer</span><input name="manufacturer" placeholder="Manufacturer" /></label><label class="form-field"><span>Model</span><input name="model" placeholder="Model number" /></label><label class="form-field"><span>Serial number</span><input name="serial" placeholder="Serial number" /></label><label class="form-field"><span>Installation date</span><input name="installationDate" type="date" value="${today}" /></label></div><div class="modal-actions"><button class="btn secondary" type="button" data-action="close-modal">Cancel</button><button class="btn primary" type="submit">${icon('plus', 15)}Add asset</button></div></form>`);
  if (m.type === 'new-checklist') return modalShell('New checklist template', 'Set a repeatable standard for your engineering team', `<form data-form="checklist"><div class="form-grid"><label class="form-field full"><span>Checklist name</span><input name="name" required placeholder="e.g. Monthly FCU inspection" /></label><label class="form-field full"><span>Description</span><textarea name="description" rows="2" placeholder="What does this checklist protect or verify?"></textarea></label><label class="form-field"><span>Area</span><select name="area">${selectOptions(['Guest Rooms', 'Public Areas', 'Back of House', 'Plant / Engineering', 'External Areas'])}</select></label><label class="form-field"><span>Asset category</span><select name="category">${selectOptions(['General', 'Electrical', 'HVAC', 'Plumbing', 'Fire & Safety'])}</select></label><label class="form-field"><span>Frequency</span><select name="frequency">${selectOptions(['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Custom'])}</select></label><label class="form-field"><span>Assigned department</span><select name="department">${selectOptions(['Engineering', 'Housekeeping', 'Security', 'Food & Beverage'])}</select></label></div><div class="schedule-picker"><div><strong>Required days</strong><span>Choose the days this schedule generates tasks.</span></div><div class="weekday-picker">${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, i) => `<label><input type="checkbox" name="days" value="${day}" ${i < 5 ? 'checked' : ''}/><span>${day.slice(0, 3)}</span></label>`).join('')}</div></div><div class="modal-actions"><button class="btn secondary" type="button" data-action="close-modal">Cancel</button><button class="btn primary" type="submit">${icon('plus', 15)}Create template</button></div></form>`);
  if (m.type === 'new-area') return modalShell('Add hotel area', 'Create an operational zone for tasks and assets', `<form data-form="area"><div class="form-grid"><label class="form-field full"><span>Area name</span><input name="name" required placeholder="e.g. Roof Plant Deck" /></label><label class="form-field"><span>Area type</span><select name="type">${selectOptions(['Guest Rooms', 'Public Areas', 'Back-of-House', 'Plant / Engineering', 'External Areas'])}</select></label><label class="form-field"><span>Parent area</span><select name="parent">${selectOptions(['None', 'Guest Rooms', 'Public Areas', 'Back of House', 'Plant / Engineering', 'External Areas'])}</select></label><label class="form-field"><span>Space count</span><input name="count" type="number" min="1" value="1" /></label><label class="form-field"><span>Status</span><select name="status">${selectOptions(['Active', 'Draft'])}</select></label></div><div class="modal-actions"><button class="btn secondary" type="button" data-action="close-modal">Cancel</button><button class="btn primary" type="submit">${icon('plus', 15)}Add area</button></div></form>`);
  if (m.type === 'new-user') return modalShell('Invite team member', 'Give a colleague the right level of access', `<form data-form="user"><div class="form-grid"><label class="form-field full"><span>Full name</span><input name="name" required placeholder="e.g. Taylor Green" /></label><label class="form-field full"><span>Email address</span><input name="email" type="email" required placeholder="name@asterhouse.com" /></label><label class="form-field"><span>Role</span><select name="role">${selectOptions(['Technician', 'Maintenance Manager', 'Administrator'])}</select></label><label class="form-field"><span>Department</span><select name="department">${selectOptions(['Engineering', 'Management', 'Housekeeping', 'Security'])}</select></label></div><div class="modal-invite-note">${icon('shield', 16)} Access can be changed at any time from the role permissions matrix.</div><div class="modal-actions"><button class="btn secondary" type="button" data-action="close-modal">Cancel</button><button class="btn primary" type="submit">${icon('users', 15)}Send invitation</button></div></form>`);
  if (m.type === 'new-fault') return renderFaultModal({ type: 'fault', standalone: true });
  if (m.type === 'asset-detail') return renderAssetDetail(getAsset(m.id));
  if (m.type === 'room-detail') return renderRoomDetail(state.rooms.find(room => room.id === m.id));
  if (m.type === 'fault-detail') return renderFaultDetail(state.faults.find(fault => fault.id === m.id));
  if (m.type === 'checklist-detail') return renderChecklistDetail(state.checklists.find(item => item.id === m.id));
  if (m.type === 'qr') return renderQrModal(getAsset(m.id));
  if (m.type === 'assign-task') return renderAssignModal();
  if (m.type === 'new-inspection') return renderNewInspectionModal();
  if (m.type === 'schedule') return renderScheduleModal();
  if (m.type === 'recurring') return modalShell('Recurring issue review', 'A signal that repair frequency may be hiding a replacement decision', `<div class="recurring-detail"><div class="recurring-detail-banner">${icon('alert', 21)}<div><strong>Room 205 · HVAC-ROOM-205-001</strong><span>5 faults reported in the last 90 days</span></div><span class="status-badge danger"><span class="status-dot"></span>Review required</span></div><div class="recurring-history">${[['10 Aug', 'AC not cooling', 'High'], ['05 Aug', 'AC drain partially blocked', 'High'], ['22 Jul', 'Unusual compressor noise', 'Medium'], ['11 Jul', 'AC not cooling', 'High'], ['02 Jun', 'AC filter blocked', 'Medium']].map(item => `<div><span>${item[0]}</span><strong>${item[1]}</strong>${priorityBadge(item[2])}</div>`).join('')}</div><div class="modal-actions"><button class="btn secondary" data-action="close-modal">Close</button><button class="btn primary" data-route="assets">Open asset history</button></div></div>`);
  return '';
}

function renderFaultModal(meta = {}) {
  const task = meta.taskId ? getTask(meta.taskId) : null;
  const item = task?.items.find(i => i.id === meta.itemId);
  const defaultDesc = item ? `${item.description} · ${task.location}` : '';
  return modalShell(meta.standalone ? 'Report a fault' : 'Report fault from inspection', 'Capture enough detail for the team to take corrective action.', `<form data-form="fault" data-task-id="${meta.taskId || ''}" data-item-id="${meta.itemId || ''}"><div class="fault-source">${icon('alert', 16)}<span>${item ? `Failed item: <strong>${esc(item.description)}</strong>` : 'The fault will be added to the live fault register.'}</span></div><div class="form-grid"><label class="form-field full"><span>Fault description <b>*</b></span><textarea name="description" required rows="3" placeholder="Describe what is wrong and where...">${esc(defaultDesc)}</textarea></label><label class="form-field"><span>Priority</span><select name="priority">${selectOptions(['Critical', 'High', 'Medium', 'Low'], item ? 'High' : 'Medium')}</select></label><label class="form-field"><span>Category</span><select name="category">${selectOptions(['HVAC', 'Electrical', 'Plumbing', 'Fire & Safety', 'Security', 'General'])}</select></label><label class="form-field"><span>Location</span><input name="location" required value="${esc(task?.location || '')}" placeholder="Room or area" /></label><label class="form-field"><span>Asset ID</span><input name="asset" value="${esc(meta.asset || '')}" placeholder="Optional asset code" /></label><label class="form-field"><span>Assign to</span><select name="assignedTo">${selectOptions(defaultStaff.filter(user => user.role === 'Technician').map(user => user.name), task?.assignee || 'John Carter')}</select></label><label class="form-field"><span>Due date</span><input name="dueDate" type="date" value="${today}" /></label></div><label class="photo-upload large">${icon('camera', 17)}<div><strong>Add evidence photo</strong><span>Take a photo or choose from device</span></div><input type="file" name="photo" accept="image/*" capture="environment" /></label><div class="modal-actions"><button class="btn secondary" type="button" data-action="close-modal">Cancel</button><button class="btn primary" type="submit">${icon('alert', 15)}Create fault</button></div></form>`);
}

function renderAssetDetail(asset) {
  if (!asset) return '';
  return modalShell(`${esc(asset.name)}`, `${esc(asset.assetCode)} · Asset record`, `<div class="asset-detail-header"><div class="asset-detail-visual ${areaTone(asset.location)}">${icon(asset.category === 'HVAC' ? 'bolt' : 'box', 30)}</div><div><div class="detail-badges">${statusBadge(asset.condition)} ${asset.status === 'Operational' ? statusBadge('Operational', 'success') : statusBadge(asset.status, 'warning')}</div><strong>${esc(asset.room)}</strong><span>${esc(asset.location)} · ${esc(asset.category)}</span></div><button class="qr-big" data-action="show-qr" data-id="${asset.id}">${icon('qr', 24)}<small>QR code</small></button></div><div class="detail-grid"><div><span>Manufacturer</span><strong>${esc(asset.manufacturer)}</strong></div><div><span>Model</span><strong>${esc(asset.model)}</strong></div><div><span>Serial number</span><strong>${esc(asset.serial)}</strong></div><div><span>Warranty expiry</span><strong>${dateLabel(asset.warrantyExpiry)}</strong></div><div><span>Installed</span><strong>${dateLabel(asset.installationDate)}</strong></div><div><span>Next service</span><strong>${dateLabel(asset.nextService)}</strong></div></div><div class="detail-section"><div class="detail-section-head"><div><h3>Maintenance history</h3><p>Latest work recorded against this asset</p></div><button class="quiet-button" data-action="asset-history">View all</button></div>${asset.history.map(history => `<div class="history-row"><span class="history-date">${dateLabel(history.date)}</span><div><strong>${esc(history.activity)}</strong><span>${esc(history.technician)}</span></div>${statusBadge(history.result, history.result === 'Pass' ? 'success' : 'info')}</div>`).join('')}</div><div class="modal-actions"><button class="btn secondary" data-action="close-modal">Close</button><button class="btn primary" data-action="report-asset-fault" data-id="${asset.id}">${icon('alert', 15)}Report fault</button></div>`);
}

function renderRoomDetail(room) {
  if (!room) return '';
  const roomAssets = state.assets.filter(asset => asset.room === `Room ${room.roomNumber}`);
  return modalShell(`Room ${esc(room.roomNumber)}`, `${esc(room.roomType)} · ${esc(room.floor)}`, `<div class="room-detail-banner"><div class="large-room-number">${esc(room.roomNumber)}</div><div><span class="eyebrow">CURRENT CONDITION</span><strong>${room.status === 'Attention' ? 'Needs attention' : room.status === 'Pending' ? 'Inspection pending' : 'Good standing'}</strong><small>Last inspected ${dateLabel(room.lastInspection)}</small></div>${statusBadge(room.status, room.status === 'Attention' ? 'warning' : room.status === 'Pending' ? 'neutral' : 'success')}</div><div class="detail-section"><div class="detail-section-head"><div><h3>Room assets</h3><p>${roomAssets.length} assets registered</p></div><button class="quiet-button" data-action="room-assets">Open register</button></div><div class="room-assets-list">${roomAssets.map(asset => `<button data-action="view-asset" data-id="${asset.id}"><span class="asset-mini-icon ${areaTone(asset.location)}">${icon(asset.category === 'HVAC' ? 'bolt' : asset.category === 'Plumbing' ? 'wrench' : 'box', 15)}</span><span><strong>${esc(asset.name)}</strong><small>${esc(asset.assetCode)}</small></span>${statusBadge(asset.condition)}${icon('chevronRight', 14)}</button>`).join('')}</div></div><div class="room-detail-actions"><button class="btn secondary" data-action="close-modal">Close</button><button class="btn primary" data-action="start-room-inspection" data-id="${room.id}">${icon('play', 15)}Start inspection</button></div>`);
}

function renderFaultDetail(fault) {
  if (!fault) return '';
  return modalShell(`${esc(fault.id)} · Fault details`, 'Corrective action record and escalation history', `<div class="fault-detail-header"><div class="fault-detail-icon ${fault.priority.toLowerCase()}">${icon('alert', 23)}</div><div><h3>${esc(fault.description)}</h3><p>${esc(fault.location)} · ${esc(fault.asset)}</p></div><div>${priorityBadge(fault.priority)}</div></div><div class="fault-status-flow"><span class="done">Open</span><i></i><span class="${['Assigned', 'In Progress', 'Waiting for Parts', 'Completed', 'Verified', 'Closed'].includes(fault.status) ? 'done' : ''}">Assigned</span><i></i><span class="${['In Progress', 'Waiting for Parts', 'Completed', 'Verified', 'Closed'].includes(fault.status) ? 'done' : ''}">In progress</span><i></i><span class="${['Completed', 'Verified', 'Closed'].includes(fault.status) ? 'done' : ''}">Resolved</span></div><div class="detail-grid"><div><span>Reported by</span><strong>${esc(fault.reportedBy)}</strong></div><div><span>Reported on</span><strong>${dateLabel(fault.reportedAt?.slice(0, 10))} at ${timeLabel(fault.reportedAt)}</strong></div><div><span>Assigned to</span><strong>${esc(fault.assignedTo)}</strong></div><div><span>Due date</span><strong>${dateLabel(fault.dueDate)}</strong></div></div><div class="corrective-action"><div class="corrective-action-head"><div><h3>Corrective action</h3><p>Keep the work and evidence together.</p></div>${statusBadge(fault.status)}</div><label class="form-field"><span>Action required</span><textarea rows="3" placeholder="Describe the corrective action...">Inspect, repair and record evidence for this fault.</textarea></label><div class="work-evidence"><button class="photo-upload">${icon('camera', 15)}Before photo</button><button class="photo-upload">${icon('camera', 15)}After photo</button><button class="parts-button">${icon('plus', 15)}Parts used</button></div></div><div class="modal-actions"><button class="btn secondary" data-action="close-modal">Close</button><button class="btn primary" data-action="advance-fault" data-id="${fault.id}">${icon('check', 15)}Mark ${fault.status === 'Open' ? 'assigned' : 'completed'}</button></div>`);
}

function renderChecklistDetail(checklist) {
  if (!checklist) return '';
  const sample = checklist.name.includes('Guest') ? demoItems.electrical.concat(demoItems.hvac).slice(0, 8) : ['Check equipment condition', 'Verify safe operation', 'Record meter reading', 'Check for abnormal noise', 'Confirm signage and access'];
  return modalShell(esc(checklist.name), `${esc(checklist.area)} · ${esc(checklist.frequency)} schedule`, `<div class="checklist-detail-banner"><div class="template-icon ${areaTone(checklist.area)}">${icon('clipboard', 24)}</div><div><strong>${checklist.items} checklist items</strong><span>Assigned to ${esc(checklist.department)} · ${checklist.active ? 'Active schedule' : 'Draft'}</span></div><button class="toggle ${checklist.active ? 'on' : ''}"><i></i></button></div><div class="schedule-rule"><div><strong>Runs every ${esc(checklist.frequency.toLowerCase())}</strong><span>Required days: ${checklist.days.join(' · ')}</span></div><button class="quiet-button">Edit schedule ${icon('chevronRight', 14)}</button></div><div class="sample-items"><div class="detail-section-head"><div><h3>Checklist items</h3><p>Preview of the inspection standard</p></div><button class="quiet-button">Edit items</button></div>${sample.map((item, i) => `<div><span class="item-number">${String(i + 1).padStart(2, '0')}</span><span>${esc(item)}</span>${i < 7 ? statusBadge('Required', 'neutral') : ''}</div>`).join('')}</div><div class="modal-actions"><button class="btn secondary" data-action="close-modal">Close</button><button class="btn primary" data-action="duplicate-checklist" data-id="${checklist.id}">${icon('clipboard', 15)}Duplicate template</button></div>`);
}

function renderQrModal(asset) {
  if (!asset) return '';
  return modalShell('Asset QR code', 'Print or scan this code to open the asset record', `<div class="qr-modal-content"><div class="fake-qr">${Array.from({ length: 81 }, (_, i) => `<i class="${(i * 7 + i * i) % 5 < 3 ? 'filled' : ''}"></i>`).join('')}</div><strong>${esc(asset.assetCode)}</strong><span>${esc(asset.name)} · ${esc(asset.room)}</span><div class="modal-actions"><button class="btn secondary" data-action="close-modal">Close</button><button class="btn primary" data-action="print-qr">${icon('printer', 15)}Print QR label</button></div></div>`);
}

function renderAssignModal() {
  return modalShell('Assign maintenance task', 'Create a one-off task for a technician', `<form data-form="assign"><div class="form-grid"><label class="form-field full"><span>Task name</span><input name="title" required placeholder="e.g. Room 305 follow-up inspection" /></label><label class="form-field"><span>Area</span><select name="area">${selectOptions(['Guest Rooms', 'Public Areas', 'Back of House', 'Plant / Engineering', 'External Areas'])}</select></label><label class="form-field"><span>Location</span><input name="location" required placeholder="Room or area" /></label><label class="form-field"><span>Assign to</span><select name="assignee">${selectOptions(defaultStaff.filter(user => user.role === 'Technician').map(user => user.name), 'John Carter')}</select></label><label class="form-field"><span>Priority</span><select name="priority">${selectOptions(['Critical', 'High', 'Medium', 'Low'], 'Medium')}</select></label><label class="form-field"><span>Due date</span><input type="date" name="date" value="${today}" /></label><label class="form-field"><span>Due time</span><input type="time" name="time" value="12:00" /></label></div><div class="modal-actions"><button type="button" class="btn secondary" data-action="close-modal">Cancel</button><button type="submit" class="btn primary">${icon('clipboard', 15)}Assign task</button></div></form>`);
}

function renderNewInspectionModal() {
  return modalShell('Start a new inspection', 'Choose a checklist and location to generate an inspection now', `<form data-form="new-inspection"><div class="form-grid"><label class="form-field full"><span>Checklist template</span><select name="checklist">${state.checklists.filter(c => c.active).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label><label class="form-field"><span>Area</span><select name="area">${selectOptions(['Guest Rooms', 'Public Areas', 'Plant / Engineering', 'External Areas'], 'Guest Rooms')}</select></label><label class="form-field"><span>Location</span><input name="location" required value="Room 101" /></label><label class="form-field"><span>Assign to</span><select name="assignee">${selectOptions(defaultStaff.filter(user => user.role === 'Technician').map(user => user.name), 'John Carter')}</select></label><label class="form-field"><span>Priority</span><select name="priority">${selectOptions(['High', 'Medium', 'Low'], 'Medium')}</select></label></div><div class="modal-invite-note">${icon('bolt', 16)} This creates a live task and makes it available on the assigned technician’s device.</div><div class="modal-actions"><button type="button" class="btn secondary" data-action="close-modal">Cancel</button><button type="submit" class="btn primary">${icon('play', 15)}Start inspection</button></div></form>`);
}

function renderScheduleModal() {
  return modalShell('Schedule rules', 'Active schedules automatically generate inspection tasks', `<div class="schedule-modal-list">${state.checklists.map(c => `<div class="schedule-modal-row"><div class="template-icon ${areaTone(c.area)}">${icon('calendar', 17)}</div><div><strong>${esc(c.name)}</strong><span>${esc(c.frequency)} · ${c.days.join(', ')} · ${esc(c.department)}</span></div><span>${c.active ? statusBadge('Active', 'success') : statusBadge('Draft')}</span><button class="more-button">${icon('more', 17)}</button></div>`).join('')}</div><div class="modal-actions"><button class="btn secondary" data-action="close-modal">Close</button><button class="btn primary" data-action="new-checklist">${icon('plus', 15)}New schedule</button></div>`);
}

function render() {
  const root = document.querySelector('#app');
  root.innerHTML = `<div class="app-shell">${renderSidebar()}<div class="main-shell">${renderTopbar()}<main class="content">${renderPage()}</main></div><div class="toast-stack">${state.toasts.map(t => `<div class="toast ${t.tone}">${icon(t.tone === 'danger' ? 'alert' : 'checkCircle', 16)}<span>${esc(t.message)}</span><button data-action="dismiss-toast" data-id="${t.id}">${icon('x', 14)}</button></div>`).join('')}</div>${state.modal ? renderModal() : ''}${renderSearchResults()}</div>`;
}

function closeModal() { state.modal = null; render(); }

function openTask(id) {
  const task = getTask(id);
  if (!task) return;
  state.selectedTaskId = id;
  if (!task.startedAt) { task.startedAt = new Date().toISOString(); task.status = 'In Progress'; addAudit('started inspection', task.title); saveState(); }
  state.route = 'inspection';
  render();
}

function submitInspection() {
  const task = getTask(state.selectedTaskId);
  if (!task) return;
  const missing = task.items.filter(item => item.mandatory && !item.result);
  const invalidFail = task.items.filter(item => item.result === 'Fail' && !item.comment?.trim());
  const missingFault = task.items.filter(item => item.result === 'Fail' && !item.faultCreated);
  if (missing.length) { toast(`${missing.length} required ${missing.length === 1 ? 'item is' : 'items are'} still unanswered.`, 'warning'); document.querySelector('.required-count')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (invalidFail.length) { toast('Add a comment for each failed item before submitting.', 'warning'); return; }
  if (missingFault.length) { state.modal = { type: 'fault', taskId: task.id, itemId: missingFault[0].id }; render(); return; }
  task.status = 'Completed'; task.progress = 100; task.completedAt = new Date().toISOString(); state.metrics.completed += 1; state.metrics.pending = Math.max(0, state.metrics.pending - 1); state.metrics.failed += task.items.filter(item => item.result === 'Fail').length; addAudit('completed inspection', task.title); saveState(); toast('Inspection submitted successfully.'); setTimeout(() => { state.route = 'my-tasks'; render(); }, 700);
}

function handleClick(event) {
  const target = event.target.closest('button, [data-action], [data-route], tr, article, .notification-row');
  if (!target) return;
  const actionEl = target.closest('[data-action]');
  const action = actionEl?.dataset.action;
  const insideModal = event.target.closest('[data-modal-content]');
  // The backdrop owns the close action. Never treat a click on a form control
  // inside a modal as a backdrop click.
  if (insideModal && action === 'close-modal' && !event.target.closest('button[data-action="close-modal"]') && !target.dataset.route) return;
  const suggestion = event.target.closest('[data-filter-suggestion]');
  if (suggestion) {
    state.filters.global = suggestion.dataset.filterSuggestion;
    render();
    setTimeout(() => document.querySelector('.global-search-input')?.focus(), 20);
    return;
  }
  if (action === 'close-modal' && !insideModal) { closeModal(); return; }
  if (action === 'close-modal' && event.target.closest('button[data-action="close-modal"]')) { closeModal(); return; }
  const route = target.dataset.route;
  if (route) { state.route = route; state.modal = null; state.filters.global = ''; saveState(); render(); return; }
  if (!action) return;
  if (action === 'toggle-sidebar') { document.body.classList.toggle('sidebar-open'); return; }
  if (action === 'property-switcher') { toast('Multi-property switching is ready for additional hotel profiles.', 'info'); return; }
  if (action === 'close-modal') { closeModal(); return; }
  if (action === 'focus-search') { document.querySelector('.global-search')?.classList.add('focused'); document.querySelector('.global-search-input')?.focus(); state.modal = { type: 'global-search' }; render(); setTimeout(() => document.querySelector('.global-search-input')?.focus(), 20); return; }
  if (action === 'show-help') { state.modal = { type: 'help' }; render(); return; }
  if (action === 'notifications') { state.modal = { type: 'notifications' }; render(); return; }
  if (action === 'mark-notifications') { state.notifications.forEach(n => { n.unread = false; }); saveState(); render(); return; }
  if (action === 'notification-item') { state.notifications.forEach(n => { n.unread = false; }); state.modal = null; state.route = 'faults'; saveState(); render(); return; }
  if (action === 'open-task') { openTask(actionEl.dataset.id); return; }
  if (action === 'back-from-inspection') { state.route = 'my-tasks'; state.selectedTaskId = null; render(); return; }
  if (action === 'set-result') { const task = getTask(state.selectedTaskId); const item = task?.items.find(i => i.id === actionEl.dataset.itemId); if (!item) return; item.result = actionEl.dataset.result; if (item.result === 'Fail') { state.modal = { type: 'fault', taskId: task.id, itemId: item.id }; } task.progress = Math.round((task.items.filter(i => i.result).length / task.items.length) * 100); saveState(); render(); return; }
  if (action === 'report-item-fault') { state.modal = { type: 'fault', taskId: state.selectedTaskId, itemId: actionEl.dataset.itemId }; render(); return; }
  if (action === 'report-fault-from-inspection') { state.modal = { type: 'new-fault' }; render(); return; }
  if (action === 'review-faults') { document.querySelector('.has-fail')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (action === 'submit-inspection') { submitInspection(); return; }
  if (action === 'save-inspection') { saveState(); toast('Draft saved on this device.'); return; }
  if (action === 'new-inspection') { state.modal = { type: 'new-inspection' }; render(); return; }
  if (action === 'assign-task') { state.modal = { type: 'assign-task' }; render(); return; }
  if (action === 'schedule-view' || action === 'schedule-rules') { state.modal = { type: 'schedule' }; render(); return; }
  if (action === 'task-filter' || action === 'inspection-filter') { toast('Filters are ready — choose a status or area to refine the view.', 'info'); return; }
  if (action === 'scan-asset') { state.modal = { type: 'qr', id: state.assets[0].id }; render(); return; }
  if (action === 'new-checklist') { state.modal = { type: 'new-checklist' }; render(); return; }
  if (action === 'view-checklist') { state.modal = { type: 'checklist-detail', id: actionEl.dataset.id }; render(); return; }
  if (action === 'new-asset') { state.modal = { type: 'new-asset' }; render(); return; }
  if (action === 'view-asset') { state.modal = { type: 'asset-detail', id: actionEl.dataset.id }; render(); return; }
  if (action === 'show-qr') { event.stopPropagation(); state.modal = { type: 'qr', id: actionEl.dataset.id }; render(); return; }
  if (action === 'new-room') { toast('Room creation is available to administrators from the property setup flow.', 'info'); return; }
  if (action === 'view-room') { state.modal = { type: 'room-detail', id: actionEl.dataset.id }; render(); return; }
  if (action === 'start-room-inspection') { const room = state.rooms.find(r => r.id === actionEl.dataset.id); state.modal = null; state.route = 'inspection'; state.selectedTaskId = state.tasks[0].id; const task = getTask(state.selectedTaskId); task.location = `Room ${room.roomNumber}`; task.scope = `Room ${room.roomNumber}`; task.status = 'In Progress'; task.startedAt = new Date().toISOString(); render(); return; }
  if (action === 'new-area') { state.modal = { type: 'new-area' }; render(); return; }
  if (action === 'open-area') { state.route = 'assets'; state.filters.asset = ''; state.modal = null; render(); return; }
  if (action === 'floor-plan') { toast('Interactive floor plan will open when a property map is configured.', 'info'); return; }
  if (action === 'new-fault') { state.modal = { type: 'new-fault' }; render(); return; }
  if (action === 'open-fault') { state.modal = { type: 'fault-detail', id: actionEl.dataset.id }; render(); return; }
  if (action === 'advance-fault') { const fault = state.faults.find(f => f.id === actionEl.dataset.id); if (fault) { fault.status = fault.status === 'Open' ? 'Assigned' : fault.status === 'Assigned' || fault.status === 'In Progress' ? 'Completed' : 'Closed'; if (fault.status === 'Completed') fault.resolvedAt = new Date().toISOString(); addAudit(`changed fault status to ${fault.status}`, fault.id); saveState(); state.modal = null; toast(`Fault ${fault.id} updated to ${fault.status}.`); } return; }
  if (action === 'report-asset-fault') { state.modal = { type: 'fault', standalone: true, asset: getAsset(actionEl.dataset.id)?.assetCode }; render(); return; }
  if (action === 'recurring-report') { state.modal = { type: 'recurring' }; render(); return; }
  if (action === 'new-pm') { toast('Preventive plan builder is ready for your next asset schedule.', 'info'); return; }
  if (action === 'export-pm' || action === 'export-assets' || action === 'export-faults' || action === 'export-rooms' || action === 'export-users' || action === 'export-technicians' || action === 'export-inspections' || action === 'export-report' || action === 'export-report-excel') { downloadExport(action); return; }
  if (action === 'print-report' || action === 'print-qr') { window.print(); return; }
  if (action === 'generate-report') { toast('Report refreshed from 342 live records.'); return; }
  if (action === 'permissions') { toast('Permission matrix opened for administrators.', 'info'); return; }
  if (action === 'reset-data') { if (window.confirm('Reset this demo back to the original sample data?')) { localStorage.removeItem(STORAGE_KEY); window.location.reload(); } return; }
  if (action === 'save-settings') { saveState(); toast('Settings saved successfully.'); return; }
  if (action === 'toggle-setting') { actionEl.classList.toggle('on'); return; }
  if (action === 'view-audit') { toast('Audit trail contains every important change and cannot be edited.', 'info'); return; }
  if (action === 'dismiss-toast') { state.toasts = state.toasts.filter(item => String(item.id) !== String(actionEl.dataset.id)); render(); return; }
  if (action === 'more-actions') { toast('More inspection actions are available after saving a draft.', 'info'); return; }
  if (action === 'asset-history' || action === 'room-assets') { toast('Full history is available in the maintenance records report.', 'info'); return; }
  if (action === 'duplicate-checklist') { const source = state.checklists.find(c => c.id === actionEl.dataset.id); if (source) { state.checklists.push({ ...source, id: `cl-${Date.now()}`, name: `${source.name} · Copy`, active: false, updated: '10 Aug 2026' }); saveState(); state.modal = null; toast('Checklist template duplicated.'); } return; }
}

function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const values = Object.fromEntries(new FormData(form).entries());
  const formType = form.dataset.form;
  if (formType === 'asset') {
    const codePrefix = values.category === 'HVAC' ? 'HVAC' : values.category === 'Electrical' ? 'ELE' : values.category === 'Plumbing' ? 'PLB' : 'AST';
    const newAsset = { id: `asset-new-${Date.now()}`, assetCode: `${codePrefix}-NEW-${String(state.assets.length + 1).padStart(3, '0')}`, name: values.name, category: values.category, type: values.type || values.name, location: values.location, room: values.room, manufacturer: values.manufacturer || 'Not recorded', model: values.model || 'Not recorded', serial: values.serial || 'Pending', installationDate: values.installationDate, warrantyExpiry: '', condition: 'Good', status: 'Operational', nextService: today, history: [] };
    state.assets.unshift(newAsset); addAudit('created asset', newAsset.assetCode); saveState(); state.modal = null; toast(`${newAsset.name} added to the asset register.`); return;
  }
  if (formType === 'checklist') {
    const days = [...form.querySelectorAll('input[name="days"]:checked')].map(input => input.value.slice(0, 3));
    const checklist = { id: `cl-${Date.now()}`, name: values.name, description: values.description || 'New engineering checklist template.', area: values.area, category: values.category, frequency: values.frequency, days, department: values.department, items: 0, active: false, updated: '10 Aug 2026' };
    state.checklists.unshift(checklist); addAudit('created checklist template', checklist.name); saveState(); state.modal = null; toast('Checklist template created as a draft.'); return;
  }
  if (formType === 'area') {
    const color = areaTone(values.type);
    state.areas.push({ id: `area-${Date.now()}`, name: values.name, type: values.type, count: Number(values.count) || 1, assets: 0, openFaults: 0, color }); addAudit('created hotel area', values.name); saveState(); state.modal = null; toast(`${values.name} added to the property map.`); return;
  }
  if (formType === 'user') {
    const user = { id: `u-${Date.now()}`, name: values.name, email: values.email, role: values.role, department: values.department, status: 'Invited', initials: initials(values.name) }; state.staff.push(user); addAudit('invited user', user.name); saveState(); state.modal = null; toast(`Invitation sent to ${user.email}.`); return;
  }
  if (formType === 'fault') {
    const task = form.dataset.taskId ? getTask(form.dataset.taskId) : null;
    const item = task?.items.find(i => i.id === form.dataset.itemId);
    const fault = { id: `F-${2048 + state.faults.length + 1}`, description: values.description, asset: values.asset || 'Not linked', location: values.location, area: task?.area || 'Guest Rooms', reportedBy: state.currentUser.name, assignedTo: values.assignedTo || 'John Carter', priority: values.priority, status: 'Open', reportedAt: new Date().toISOString(), dueDate: values.dueDate || today, category: values.category, recurrence: 1 };
    state.faults.unshift(fault); state.metrics.openFaults = (state.metrics.openFaults || 5) + 1; if (item) item.faultCreated = true; addAudit('reported a fault', `${fault.id} · ${fault.description}`); if (fault.priority === 'Critical') state.notifications.unshift({ id: `n-${Date.now()}`, icon: 'alert', tone: 'danger', title: 'Critical fault reported', text: fault.description, time: 'Just now', unread: true }); saveState(); state.modal = null; toast(fault.priority === 'Critical' ? 'Critical fault created — manager notified.' : 'Fault created and assigned to the engineering queue.', fault.priority === 'Critical' ? 'danger' : 'success'); return;
  }
  if (formType === 'assign') {
    const assignee = defaultStaff.find(user => user.name === values.assignee) || defaultStaff[1];
    const task = { id: `task-${Date.now()}`, code: `INSP-${1030 + state.tasks.length}`, title: values.title, scope: values.location, area: values.area, location: values.location, checklist: 'Ad hoc maintenance inspection', assignee: values.assignee, assigneeId: assignee.id, priority: values.priority, status: 'Pending', due: values.time || '12:00', progress: 0, items: [{ id: `adhoc-${Date.now()}`, category: 'General', description: 'Complete assigned maintenance inspection', mandatory: true, result: '', comment: '', photo: '' }], scheduledDate: values.date || today };
    state.tasks.push(task); state.metrics.pending += 1; state.metrics.scheduled += 1; addAudit('assigned task', `${task.title} → ${task.assignee}`); saveState(); state.modal = null; toast(`Task assigned to ${task.assignee}.`); return;
  }
  if (formType === 'new-inspection') {
    const template = state.checklists.find(c => c.id === values.checklist) || state.checklists[0];
    const assignee = defaultStaff.find(user => user.name === values.assignee) || defaultStaff[1];
    const task = { id: `task-${Date.now()}`, code: `INSP-${1030 + state.tasks.length}`, title: template.name, scope: values.location, area: values.area, location: values.location, checklist: template.name, assignee: assignee.name, assigneeId: assignee.id, priority: values.priority, status: 'In Progress', due: 'Now', progress: 0, startedAt: new Date().toISOString(), scheduledDate: today, items: ['Check general condition', 'Verify safe operation', 'Record readings', 'Check for visible defects', 'Add notes and evidence'].map((description, i) => ({ id: `new-${Date.now()}-${i}`, category: 'General checks', description, mandatory: true, result: '', comment: '', photo: '' })) };
    state.tasks.unshift(task); state.selectedTaskId = task.id; state.route = 'inspection'; state.modal = null; state.metrics.scheduled += 1; state.metrics.pending += 1; addAudit('started inspection', task.title); saveState(); render(); return;
  }
}

function handleInput(event) {
  const input = event.target;
  if (input.dataset.filter) {
    const key = input.dataset.filter;
    state.filters[key] = input.value;
    if (key === 'global') { render(); setTimeout(() => { const searchInput = document.querySelector('.global-search-input'); searchInput?.focus(); searchInput?.setSelectionRange(input.value.length, input.value.length); }, 10); }
    else render();
    return;
  }
  if (input.dataset.itemComment) { const task = getTask(state.selectedTaskId); const item = task?.items.find(i => i.id === input.dataset.itemComment); if (item) { item.comment = input.value; saveState(); } return; }
  if (input.dataset.setting) { state.settings[input.dataset.setting] = input.value; saveState(); }
}

function handleChange(event) {
  const input = event.target;
  if (input.dataset.itemPhoto) { const task = getTask(state.selectedTaskId); const item = task?.items.find(i => i.id === input.dataset.itemPhoto); if (item && input.files[0]) { item.photo = input.files[0].name; saveState(); render(); toast('Photo attached to checklist item.'); } return; }
  if (input.dataset.setting) { state.settings[input.dataset.setting] = input.value; saveState(); }
}

function downloadExport(action) {
  let headers = ['ID', 'Name', 'Location', 'Status'];
  let rows = [];
  if (action === 'export-assets') { headers = ['Asset ID', 'Asset name', 'Category', 'Location', 'Room', 'Condition', 'Status']; rows = state.assets.map(a => [a.assetCode, a.name, a.category, a.location, a.room, a.condition, a.status]); }
  else if (action === 'export-faults') { headers = ['Fault ID', 'Description', 'Location', 'Priority', 'Assigned to', 'Due date', 'Status']; rows = state.faults.map(f => [f.id, f.description, f.location, f.priority, f.assignedTo, f.dueDate, f.status]); }
  else if (action === 'export-rooms') { headers = ['Room', 'Room type', 'Floor', 'Status', 'Assets', 'Last inspection']; rows = state.rooms.map(r => [r.roomNumber, r.roomType, r.floor, r.status, r.assets, r.lastInspection]); }
  else if (action === 'export-users') { headers = ['Name', 'Email', 'Role', 'Department', 'Status']; rows = state.staff.map(u => [u.name, u.email, u.role, u.department, u.status]); }
  else if (action === 'export-pm') { headers = ['Maintenance plan', 'Asset', 'Trigger', 'Due', 'Assigned to', 'Status']; rows = [['Generator 1 · 250-hour service', 'Diesel Generator 1', 'Running hours · 2,500 h', '12 Aug 2026', 'Peter Walsh', 'Due soon'], ['Room AC filter clean · Floor 2', '10 × Split AC units', 'Monthly · Calendar', '15 Aug 2026', 'John Carter', 'Scheduled']]; }
  else if (action === 'export-technicians') { headers = ['Technician', 'Assigned', 'Completed', 'Completion', 'Pass rate', 'Faults raised']; rows = [['John Carter', '68', '64', '94%', '93%', '6'], ['Sarah Kim', '61', '59', '97%', '96%', '4'], ['Peter Walsh', '58', '52', '90%', '88%', '8']]; }
  else { headers = ['Inspection', 'Location', 'Technician', 'Due', 'Status']; rows = state.tasks.map(t => [t.title, t.location, t.assignee, t.due, t.status]); }
  const csv = [headers, ...rows].map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: action === 'export-report-excel' ? 'application/vnd.ms-excel' : 'text/csv;charset=utf-8' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `aster-house-${action.replace('export-', '')}-${today}.${action === 'export-report-excel' ? 'xls' : 'csv'}`; link.click(); URL.revokeObjectURL(url); toast(action === 'export-report-excel' ? 'Excel export downloaded.' : 'CSV export downloaded.');
}

window.addEventListener('online', () => { state.online = true; render(); toast('Connection restored — local changes synced.'); });
window.addEventListener('offline', () => { state.online = false; render(); toast('You are offline. Inspections will continue saving locally.', 'warning'); });
document.addEventListener('click', handleClick);
document.addEventListener('submit', handleSubmit);
document.addEventListener('input', handleInput);
document.addEventListener('change', handleChange);

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); state.modal = { type: 'global-search' }; render(); setTimeout(() => document.querySelector('.global-search-input')?.focus(), 20); }
  if (event.key === 'Escape' && state.modal) closeModal();
});

// The global search is rendered as a focused popover instead of a modal so it
// stays useful on both desktop and touch devices.
const originalRenderModal = renderModal;
// Keep the function body above readable while injecting the small search surface.
function renderModalWithSearch() {
  if (state.modal?.type === 'global-search') return `<div class="search-modal-backdrop" data-action="close-modal"><section class="global-search-modal" data-modal-content><div class="global-search-head">${icon('search', 19)}<input class="global-search-input" data-filter="global" value="${esc(state.filters.global)}" placeholder="Search rooms, assets, faults, technicians..." /><kbd>ESC</kbd></div>${state.filters.global ? renderSearchResults()?.replace('<div class="search-overlay">', '<div class="search-overlay embedded">') : `<div class="global-search-hints"><span>Try searching for</span><button data-filter-suggestion="Room 205">Room 205</button><button data-filter-suggestion="Generator">Generator</button><button data-filter-suggestion="F-2048">F-2048</button></div>`}</section></div>`;
  return originalRenderModal();
}
// render() calls the wrapper to ensure the global search has no navigation chrome.
const _render = render;
// Re-declare render's output path without changing the public handlers.
function renderApp() {
  const root = document.querySelector('#app');
  root.innerHTML = `<div class="app-shell">${renderSidebar()}<div class="main-shell">${renderTopbar()}<main class="content">${renderPage()}</main></div><div class="toast-stack">${state.toasts.map(t => `<div class="toast ${t.tone}">${icon(t.tone === 'danger' ? 'alert' : 'checkCircle', 16)}<span>${esc(t.message)}</span><button data-action="dismiss-toast" data-id="${t.id}">${icon('x', 14)}</button></div>`).join('')}</div>${state.modal ? renderModalWithSearch() : ''}${!state.modal ? renderSearchResults() : ''}</div>`;
}
// Use a small alias so all existing handlers remain concise.
// eslint-disable-next-line no-global-assign
render = renderApp;

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('/sw.js').catch(() => { /* Offline support is best effort. */ });
}

render();
