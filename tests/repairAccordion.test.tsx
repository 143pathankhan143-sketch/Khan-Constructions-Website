import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContactCTA } from '../src/components/ContactCTA';
import { ServicesSection } from '../src/sections/ServicesSection';

const renderServices = (onInquireService = vi.fn(), reducedMotion = true) =>
  render(
    <ServicesSection
      reducedMotion={reducedMotion}
      onInquireService={onInquireService}
      onLightboxChange={vi.fn()}
    />,
  );

describe('repair services integration', () => {
  it('opens a text-focused nested accordion without exposing specialist draft records', () => {
    const onInquire = vi.fn();
    renderServices(onInquire);

    fireEvent.click(screen.getByRole('tab', { name: /Repair & Restoration/i }));
    const panel = screen.getByRole('tabpanel', {
      name: /Building Repair & Restoration services/i,
    });

    expect(within(panel).getByText('Restore. Repair. Rebuild.')).toBeVisible();
    expect(within(panel).getByText(/qualified engineering assessment/i)).toBeVisible();
    expect(within(panel).queryByRole('img')).toBeNull();
    expect(screen.queryByText('Column Strengthening')).toBeNull();
    expect(screen.queryByText('Structural Retrofitting')).toBeNull();
    expect(screen.queryByText('Electrical Repair Coordination')).toBeNull();
    expect(screen.getByText(/before\/after comparison is implied/i)).toBeVisible();

    const itemButton = within(panel).getByRole('button', { name: /RCC Frame Repair/i });
    expect(itemButton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(itemButton);
    expect(itemButton).toHaveAttribute('aria-expanded', 'true');

    const panelId = itemButton.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    const itemPanel = document.getElementById(panelId as string);
    expect(itemPanel).toHaveAttribute('data-open', 'true');
    expect(itemPanel).toHaveAttribute('aria-hidden', 'false');
    expect(within(itemPanel as HTMLElement).getByText(/Repair of damaged building frames/i)).toBeVisible();

    fireEvent.click(
      within(itemPanel as HTMLElement).getByRole('link', { name: /Request Inquiry/i }),
    );
    expect(onInquire).toHaveBeenCalledWith('RCC Frame Repair');

    const whatsapp = within(itemPanel as HTMLElement).getByRole('link', {
      name: /WhatsApp inquiry for RCC Frame Repair/i,
    });
    expect(whatsapp.getAttribute('href')).toContain('https://wa.me/919730785397?text=');
    const itemWhatsappMessage = decodeURIComponent(whatsapp.getAttribute('href') ?? '');
    expect(itemWhatsappMessage).toContain(
      'Repair Category: RCC Structural & Frame Repair',
    );
    expect(itemWhatsappMessage).toContain('Repair Service: RCC Frame Repair');

    fireEvent.click(itemButton);
    expect(itemButton).toHaveAttribute('aria-expanded', 'false');
    expect(itemPanel).toHaveAttribute('data-open', 'false');
    expect(itemPanel).toHaveAttribute('aria-hidden', 'true');
  });

  it('supports group collapse, subcategory switching and the general repair CTA', () => {
    const onInquire = vi.fn();
    renderServices(onInquire);
    fireEvent.click(screen.getByRole('tab', { name: /Repair & Restoration/i }));

    const groupToggle = screen.getByRole('button', {
      name: /Collapse Building Repair & Restoration/i,
    });
    fireEvent.click(groupToggle);
    expect(groupToggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(
      screen.getByRole('button', { name: /Expand Building Repair & Restoration/i }),
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Civil & General Building Repair/i }),
    );
    expect(
      screen.getByRole('button', { name: /Brickwork Repair/i }),
    ).toBeVisible();
    expect(screen.queryByRole('button', { name: /RCC Frame Repair/i })).toBeNull();

    fireEvent.click(screen.getByRole('link', { name: /Discuss Your Repair Project/i }));
    expect(onInquire).toHaveBeenCalledWith('Building Repair & Restoration');
  });

  it('runs non-reduced-motion reveals without hiding repair content', async () => {
    renderServices(vi.fn(), false);
    fireEvent.click(screen.getByRole('tab', { name: /Repair & Restoration/i }));

    const itemButton = screen.getByRole('button', { name: /RCC Frame Repair/i });
    fireEvent.click(itemButton);
    expect(itemButton).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() =>
      expect(screen.getByText(/Repair of damaged building frames/i)).toBeVisible(),
    );
  });

  it('preselects a repair category in the contact composer and encodes its WhatsApp message', () => {
    render(
      <ContactCTA
        selectedService="RCC Frame Repair"
        onNavigate={vi.fn()}
        onBackToHero={vi.fn()}
      />,
    );

    const whatsapp = screen.getByRole('link', { name: /Open in WhatsApp/i });
    const message = decodeURIComponent(whatsapp.getAttribute('href') ?? '');
    expect(message).toContain('building repair and restoration project in Latur');
    expect(message).toContain('Repair Category: RCC Structural & Frame Repair');
    expect(message).toContain('Repair Service: RCC Frame Repair');

    fireEvent.click(screen.getByRole('combobox', { name: /Service Needed/i }));
    expect(screen.getByRole('option', { name: /RCC Frame Repair/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.queryByRole('option', { name: /Column Strengthening/i })).toBeNull();
  });
});
