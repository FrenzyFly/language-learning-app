// Класс ApiService для работы с API
export class ApiService {
  // Базовый URL API
  private baseUrl: string;
  
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }
  
  // Метод для выполнения запросов
  async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`API запрос завершился с ошибкой: ${response.status}`);
    }
    
    return await response.json();
  }
}

// Экспорт пустого объекта по умолчанию
export default {}; 