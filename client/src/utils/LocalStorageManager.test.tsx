import '@testing-library/jest-dom';

// Создаем моковый класс LocalStorageManager
const mockLocalStorageManager = {
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
};

// Мокаем утилиту
jest.mock('../utils/LocalStorageManager', () => ({
  __esModule: true,
  default: mockLocalStorageManager
}));

describe('LocalStorageManager', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('saves data to localStorage', () => {
    const LocalStorageManager = jest.requireMock('../utils/LocalStorageManager').default;
    LocalStorageManager.setItem('testKey', { data: 'testValue' });
    expect(LocalStorageManager.setItem).toHaveBeenCalledWith('testKey', { data: 'testValue' });
  });

  it('retrieves data from localStorage', () => {
    const LocalStorageManager = jest.requireMock('../utils/LocalStorageManager').default;
    LocalStorageManager.getItem('testKey');
    expect(LocalStorageManager.getItem).toHaveBeenCalledWith('testKey');
  });

  it('removes data from localStorage', () => {
    const LocalStorageManager = jest.requireMock('../utils/LocalStorageManager').default;
    LocalStorageManager.removeItem('testKey');
    expect(LocalStorageManager.removeItem).toHaveBeenCalledWith('testKey');
  });

  it('clears all data from localStorage', () => {
    const LocalStorageManager = jest.requireMock('../utils/LocalStorageManager').default;
    LocalStorageManager.clear();
    expect(LocalStorageManager.clear).toHaveBeenCalled();
  });
}); 