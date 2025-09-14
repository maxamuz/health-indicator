import getHealthStatus from './health';

describe('Health Status', () => {
  test('should return "healthy" for health > 50', () => {
    const character = { name: 'Маг', health: 90 };
    expect(getHealthStatus(character)).toBe('healthy');
  });

  test('should return "wounded" for health between 15 and 50', () => {
    const character = { name: 'Воин', health: 30 };
    expect(getHealthStatus(character)).toBe('wounded');
  });

  test('should return "critical" for health < 15', () => {
    const character = { name: 'Лучник', health: 10 };
    expect(getHealthStatus(character)).toBe('critical');
  });

  test('should return "wounded" for health = 50', () => {
    const character = { name: 'Паладин', health: 50 };
    expect(getHealthStatus(character)).toBe('wounded');
  });

  test('should return "wounded" for health = 15', () => {
    const character = { name: 'Жрец', health: 15 };
    expect(getHealthStatus(character)).toBe('wounded');
  });

  test('should return "critical" for health = 0', () => {
    const character = { name: 'Некромант', health: 0 };
    expect(getHealthStatus(character)).toBe('critical');
  });
});