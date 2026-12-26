import { afterEach, expect, it, vi } from 'vitest';
import { createProfileLaunch } from '../../src/lib/linkedin-motion';
import { siteIdentity } from '../../src/content/site';

afterEach(() => vi.useRealTimers());
/** Exercise real public content and the timed launch boundary without contacting LinkedIn. */
it('shows launch feedback before navigating once to the confirmed profile after 600ms', () => {
  vi.useFakeTimers();
  const feedback = vi.fn();
  const navigate = vi.fn();
  const launch = createProfileLaunch(
    siteIdentity.linkedInUrl,
    feedback,
    navigate,
  );
  launch();
  launch();
  expect(feedback).toHaveBeenCalledTimes(1);
  expect(navigate).not.toHaveBeenCalled();
  vi.advanceTimersByTime(599);
  expect(navigate).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(navigate).toHaveBeenCalledExactlyOnceWith(siteIdentity.linkedInUrl);
  launch();
  vi.runAllTimers();
  expect(navigate).toHaveBeenCalledTimes(1);
});

it('cancels pending navigation and permits a fresh one-shot launch after restoration', () => {
  vi.useFakeTimers();
  const navigate = vi.fn();
  const feedback = vi.fn();
  const launch = createProfileLaunch(
    siteIdentity.linkedInUrl,
    feedback,
    navigate,
  );
  launch();
  vi.advanceTimersByTime(300);
  launch.reset();
  vi.runAllTimers();
  expect(navigate).not.toHaveBeenCalled();
  launch();
  launch();
  vi.advanceTimersByTime(600);
  expect(feedback).toHaveBeenCalledTimes(2);
  expect(navigate).toHaveBeenCalledExactlyOnceWith(siteIdentity.linkedInUrl);
  launch.reset();
  launch();
  vi.advanceTimersByTime(600);
  expect(navigate).toHaveBeenCalledTimes(2);
});
