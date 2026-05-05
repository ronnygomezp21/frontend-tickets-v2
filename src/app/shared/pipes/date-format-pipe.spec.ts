import { DateFormatPipe } from './date-format-pipe';

describe('DateFormatPipe', () => {
  const pipe = new DateFormatPipe();

  it('debe crear una instancia', () => {
    expect(pipe).toBeTruthy();
  });

  it('debe retornar string vacío si el valor es nulo o indefinido', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });

  it('debe formatear una fecha válida', () => {
    const date = new Date(2023, 0, 1); // 1 Jan 2023
    expect(pipe.transform(date)).toBe(date.toLocaleDateString());
  });
});
