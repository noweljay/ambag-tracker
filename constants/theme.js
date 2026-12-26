export const colors = {
  background: '#FFFFFF',
  text: '#111111',
  buttonSurface: '#E6F0FF',
  primary: '#1F5FD1',
  primaryText: '#FFFFFF',
  paid: '#1E8E3E',
  unpaid: '#5F6368',
};

export const spacing = {
  small: 10,
  medium: 18,
  large: 16,
  screen: 20,
};

export const typography = {
  title: 28,
  total: 20,
  body: 18,
};

export function formatPeso(amount) {
  return `₱${amount.toLocaleString('en-PH')}`;
}