import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { FiveMemberCelebration } from './components/FiveMemberCelebration';
import {
  HERITAGE_ROTATE_INTERVAL_MS,
  KarwaanHeritageRotator,
} from './components/KarwaanHeritageRotator';
import { DRAW_STORAGE_KEY } from './engine/storage';

afterEach(() => {
  vi.useRealTimers();
  cleanup();
  window.localStorage.removeItem(DRAW_STORAGE_KEY);
});

describe('Caravan Lucky Draw 2026 - UI & Integration (Reverse Order + 7th Auto-Rotate)', () => {
  it('shows Silver Coin Rain Intro on fresh open with Hindi default and bilingual switching', () => {
    render(<App />);
    expect(screen.getByText('युवा शक्ति राष्ट्र शक्ति')).toBeTruthy();
    expect(
      screen.getAllByText('मारवाड़ी युवा मंच, राँची शाखा').length,
    ).toBeGreaterThan(0);
    expect(screen.getByText(/लकी ड्रॉ में प्रवेश करें/)).toBeTruthy();

    fireEvent.click(screen.getAllByRole('button', { name: 'English' })[0]);
    expect(
      screen.getAllByText('Marwari Yuva Manch, Ranchi Branch').length,
    ).toBeGreaterThan(0);

    fireEvent.click(
      screen.getByRole('button', { name: /ENTER LUCKY DRAW/i }),
    );
    expect(screen.getByText(/TOTAL SILVER COINS: 291/i)).toBeTruthy();
    expect(screen.getByText(/#26 • 7th Prize – Winner 1 of 20/i)).toBeTruthy();
    expect(screen.getAllByText('TEAM QUANTASTRA').length).toBeGreaterThan(0);
  });

  it('auto-rotates 7th-prize slots every 3 seconds and stops immediately when Stop is commanded', () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.click(
      screen.getByRole('button', { name: /Skip Intro|परिचय छोड़ें/i }),
    );

    // Unlock operator
    const pinInput = screen.getByPlaceholderText(/2026/);
    fireEvent.change(pinInput, { target: { value: '2026' } });
    fireEvent.click(
      screen.getByRole('button', { name: /^ऑपरेटर अनलॉक करें$/i }),
    );

    // Start 7th Prize Auto-Draw
    fireEvent.click(
      screen.getAllByRole('button', { name: /7वाँ पुरस्कार ऑटो-ड्रॉ शुरू करें/i })[0],
    );

    // Complete reveal on Slot 1 and advance past the first-curtain reveal (3.3s)
    fireEvent.click(
      screen.getAllByRole('button', { name: /COMPLETE REVEAL/i })[0],
    );
    expect(screen.getAllByText('288').length).toBeGreaterThan(0);

    act(() => {
      vi.advanceTimersByTime(3400);
    });

    // Countdown 3s -> rotates Slot 2 automatically!
    act(() => {
      vi.advanceTimersByTime(3100);
    });
    expect(screen.getAllByRole('button', { name: /COMPLETE REVEAL/i }).length).toBeGreaterThan(0);

    // Complete Slot 2 reveal -> 285 remaining
    fireEvent.click(
      screen.getAllByRole('button', { name: /COMPLETE REVEAL/i })[0],
    );
    expect(screen.getAllByText('285').length).toBeGreaterThan(0);

    // Operator issues STOP command!
    fireEvent.click(
      screen.getAllByRole('button', { name: /ऑटो-ड्रॉ रोकें/i })[0],
    );

    // Advance 5 seconds and verify it did NOT auto-rotate into Slot 3
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    const completeBtnsAfterStop = screen.getAllByRole('button', {
      name: /COMPLETE REVEAL/i,
    }) as HTMLButtonElement[];
    expect(completeBtnsAfterStop.every((b) => b.disabled)).toBe(true);
    expect(screen.getAllByText('285').length).toBeGreaterThan(0);
  });

  it('renders exactly FIVE community members in the 5th-prize celebration with dynamic balance', () => {
    let continued = false;
    render(
      <FiveMemberCelebration
        lang="hi"
        remainingCoins={215}
        onContinue={() => {
          continued = true;
        }}
      />,
    );

    const members = screen.getAllByTestId('celebration-member');
    expect(members.length).toBe(5);
    expect(
      screen.getByText('खुशियाँ बाँटने का एक छोटा सा प्रयास!'),
    ).toBeTruthy();
    expect(screen.getByText(/शेष 215 सिक्के/)).toBeTruthy();

    fireEvent.click(
      screen.getByRole('button', { name: /CONTINUE LUCKY DRAW/i }),
    );
    expect(continued).toBe(true);
  });

  it('automatically rotates Marwari quotes and themed visuals on fixed interval', () => {
    vi.useFakeTimers();
    render(<KarwaanHeritageRotator lang="en" />);

    expect(screen.getByText(/पगड़ी री शान/i)).toBeTruthy();
    expect(screen.getByText('Karwaan 2.0 • Marwari Pride')).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(HERITAGE_ROTATE_INTERVAL_MS + 600);
    });
    expect(screen.getByText(/दियो हाथ सूँ चाँदी रो सिक्को/i)).toBeTruthy();
    expect(screen.getByText('Gift of Pure Silver • Blessing')).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(HERITAGE_ROTATE_INTERVAL_MS + 600);
    });
    expect(screen.getByText(/युवा शक्ति अर राष्ट्र शक्ति/i)).toBeTruthy();
    expect(screen.getByText('Marwari Yuva Manch • Youth Power')).toBeTruthy();
  });

  it('runs full 27-winner reverse-order UI lifecycle from 7th Prize to Bumper Prize ending at 0', () => {
    const { unmount } = render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: /लकी ड्रॉ में प्रवेश करें/i }),
    );

    // Unlock Operator
    fireEvent.change(screen.getByPlaceholderText(/2026/), {
      target: { value: '2026' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: /^ऑपरेटर अनलॉक करें$/i }),
    );

    // Draw all 20 7th-prize winners manually via Start/Complete/Stop/Next
    fireEvent.click(
      screen.getAllByRole('button', { name: /7वाँ पुरस्कार ऑटो-ड्रॉ शुरू करें/i })[0],
    );
    fireEvent.click(
      screen.getAllByRole('button', { name: /ऑटो-ड्रॉ रोकें/i })[0],
    );

    for (let i = 0; i < 20; i++) {
      if (i > 0) {
        fireEvent.click(
          screen.getAllByRole('button', { name: /7वाँ पुरस्कार ऑटो-ड्रॉ शुरू करें|START DRAW/i })[0],
        );
        const stopBtns = screen.queryAllByRole('button', { name: /ऑटो-ड्रॉ रोकें/i });
        if (stopBtns.length > 0) fireEvent.click(stopBtns[0]);
      }
      fireEvent.click(
        screen.getAllByRole('button', { name: /COMPLETE REVEAL/i })[0],
      );
      if (i < 19) {
        fireEvent.click(
          screen.getAllByRole('button', { name: /NEXT WINNER/i })[0],
        );
      }
    }

    // Move from 7th -> 6th Prize (balance = 231)
    expect(screen.getAllByText('231').length).toBeGreaterThan(0);
    fireEvent.click(screen.getAllByRole('button', { name: /NEXT WINNER/i })[0]);

    // 6th Prize (-5 => 226)
    fireEvent.click(screen.getAllByRole('button', { name: /START DRAW/i })[0]);
    fireEvent.click(
      screen.getAllByRole('button', { name: /COMPLETE REVEAL/i })[0],
    );
    expect(screen.getAllByText('226').length).toBeGreaterThan(0);
    fireEvent.click(screen.getAllByRole('button', { name: /NEXT WINNER/i })[0]);

    // 5th Prize (-11 => 215) -> triggers celebration!
    fireEvent.click(screen.getAllByRole('button', { name: /START DRAW/i })[0]);
    fireEvent.click(
      screen.getAllByRole('button', { name: /COMPLETE REVEAL/i })[0],
    );
    expect(screen.getAllByText('215').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /विशेष उत्सव देखें/i }));
    expect(screen.getAllByTestId('celebration-member').length).toBe(5);

    // Refresh preserves 215 coins & 5th celebration
    unmount();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /परिचय छोड़ें/i }));
    expect(screen.getAllByTestId('celebration-member').length).toBe(5);

    // Continue resumes at 4th Prize with 215 coins
    fireEvent.click(
      screen.getByRole('button', { name: /CONTINUE LUCKY DRAW/i }),
    );
    expect(screen.getAllByText('215').length).toBeGreaterThan(0);

    // Re-unlock Operator and draw 4th, 3rd, 2nd, 1st, and Bumper Prize
    fireEvent.change(screen.getByPlaceholderText(/2026/), {
      target: { value: '2026' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: /^ऑपरेटर अनलॉक करें$/i }),
    );

    for (let i = 0; i < 5; i++) {
      fireEvent.click(screen.getAllByRole('button', { name: /START DRAW/i })[0]);
      fireEvent.click(
        screen.getAllByRole('button', { name: /COMPLETE REVEAL/i })[0],
      );
      if (i < 4) {
        fireEvent.click(
          screen.getAllByRole('button', { name: /NEXT WINNER/i })[0],
        );
      }
    }

    // Grand finale Bumper Prize drops remaining coins to exactly 0!
    expect(screen.getAllByText(/सभी 27 पुरस्कार सफलतापूर्वक घोषित/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/शेष: 0/)).toBeTruthy();
  }, 25000);
});
