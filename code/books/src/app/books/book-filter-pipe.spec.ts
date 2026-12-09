import { BookFilterPipe } from './book-filter-pipe';

describe('BookFilterPipe', () => {

  const liste = [{ titel: 'Angular 21', isbn: '1234567890', price: 29.99, coverUrl: 'url1', stars: 4 },
  { titel: 'Angular 22', isbn: '0987654321', price: 39.99, coverUrl: 'url2', stars: 5 }];

  let pipe: BookFilterPipe = new BookFilterPipe();

  beforeEach(() => {
    pipe = new BookFilterPipe();
  });

  beforeAll(() => { });

  afterEach(() => { });
  afterAll(() => { });


  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('works with an empty list of books', () => {
    const result = pipe.transform([], '');
    expect(result.length).toBe(0);
  });

  it('works with an empty list of books and search data', () => {
    const result = pipe.transform([], '21');
    expect(result.length).toBe(0);
  });

  it('works with an list of books and search data', () => {
    const result = pipe.transform(liste, '21');
    expect(result.length).toBe(1);
  });

  it('ignores upper/lower case', () => {
    const result = pipe.transform(liste, 'ANGULAR');
    expect(result.length).toBe(2);
  });

  it('ignores whitespace in front of the search value', () => {
    const result = pipe.transform(liste, ' ANG');
    expect(result.length).toBe(2);
  });


});
