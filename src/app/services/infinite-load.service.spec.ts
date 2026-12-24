import { InfiniteLoadService } from './infinite-load.service';

describe('InfiniteLoadService', () => {
  let service: InfiniteLoadService;
  let scrollToSpy: jasmine.Spy;

  beforeEach(() => {
    scrollToSpy = spyOn(window, 'scrollTo').and.stub();

    service = new InfiniteLoadService();
  });

  it('should set scroll position', () => {
    service.setScrollPosition(500);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 500, behavior: 'smooth' });
  });

  it('should keep initialization at the top without a smooth scroll', () => {
    service.scrollToTop();
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  });
});
