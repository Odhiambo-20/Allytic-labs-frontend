import { render, screen, fireEvent } from '@testing-library/react';
import CookieConsent from '../components/CookieConsent';

describe('CookieConsent', () => {
  it('shows the consent choices when no decision exists', () => {
    render(<CookieConsent />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Accept All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reject Optional' })).toBeInTheDocument();
  });

  it('stores a rejected optional-cookie decision and hides the banner', () => {
    render(<CookieConsent />);

    fireEvent.click(screen.getByRole('button', { name: 'Reject Optional' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('questafrika-cookie-consent') || '{}')).toMatchObject({
      necessary: true,
      analytics: false,
      marketing: false,
    });
  });
});
