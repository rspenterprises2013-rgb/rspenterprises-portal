import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { MENU_SECTIONS, SERVICES_OFFERED, STRENGTHS, BUSINESS_FOCUS } from './data/company';
import { PROJECTS } from './data/projects';

const renderPage = () => render(<App />);

describe('one-page site', () => {
  it('shows the main heading', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: /We move the earth cities are built on/i }),
    ).toBeInTheDocument();
  });

  it('has a menu link for every section, and every section exists on the page', () => {
    const { container } = renderPage();
    const menu = screen.getByRole('navigation', { name: 'Main' });
    for (const { id, label } of MENU_SECTIONS) {
      expect(within(menu).getByRole('link', { name: label })).toHaveAttribute('href', `#${id}`);
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(container.querySelector('#contact')).not.toBeNull();
  });

  it('has a Get a quote button that goes to the contact form', () => {
    renderPage();
    const quoteLinks = screen.getAllByRole('link', { name: /Get a quote/i });
    quoteLinks.forEach((link) => expect(link).toHaveAttribute('href', '#contact'));
  });

  it('lists every service, strength and business focus from the company profile', () => {
    renderPage();
    for (const service of SERVICES_OFFERED) {
      expect(screen.getByRole('heading', { name: service.name })).toBeInTheDocument();
    }
    for (const item of [...STRENGTHS, ...BUSINESS_FOCUS]) {
      expect(screen.getByRole('heading', { name: item.title })).toBeInTheDocument();
    }
  });

  it('shows all five machine types in the fleet', () => {
    renderPage();
    for (const name of ['Excavators', 'Tippers', 'Backhoe loaders (JCB)', 'Water tankers', 'Ambulances']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
  });

  it('filters completed projects by city', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /^Hosur/ }));
    expect(screen.getByRole('button', { name: /^Hosur/ })).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(screen.queryByText('Embassy East Avenue')).not.toBeInTheDocument());
    await user.click(screen.getByRole('button', { name: /^All/ }));
    expect(await screen.findByText('Embassy East Avenue')).toBeInTheDocument();
  });

  it('only uses project photos that are on the approved list (workers in helmets and hi-vis)', () => {
    const removed = ['adarsh-rmz-drain', 'tuticorin-airport', 'urbanup-g3'];
    for (const project of PROJECTS) {
      removed.forEach((name) => expect(project.img).not.toContain(name));
    }
  });

  it('shows the enquiries email and phone in the contact section', () => {
    renderPage();
    const contact = document.getElementById('contact');
    expect(within(contact).getAllByRole('link', { name: 'pm@rspenterprises.net' }).length).toBeGreaterThan(0);
    expect(within(contact).getByRole('link', { name: '+91 99010 39765' })).toHaveAttribute('href', 'tel:+919901039765');
  });
});

describe('enquiry form: email and WhatsApp', () => {
  const EXPECTED = [
    'Hi RSP, I have an enquiry from your website.',
    'Name: Ramesh Kumar',
    'Company: ABC Builders',
    'Phone / WhatsApp: 98450 12345',
    'Email: ramesh@abcbuilders.com',
    'Service needed: Excavation & rock breaking',
    'Site location: Whitefield, Bangalore',
    'Project details: 2-level basement, approx. 8,000 sq ft plot',
  ].join('\n');

  const fillAndSend = async (user, { website } = {}) => {
    await user.type(screen.getByLabelText('Full name'), 'Ramesh Kumar');
    await user.type(screen.getByLabelText('Company'), 'ABC Builders');
    await user.type(screen.getByLabelText('Phone / WhatsApp'), '98450 12345');
    await user.type(screen.getByLabelText('Email'), 'ramesh@abcbuilders.com');
    await user.selectOptions(screen.getByLabelText('Service needed'), 'Excavation & rock breaking');
    await user.type(screen.getByLabelText('Site location'), 'Whitefield, Bangalore');
    await user.type(screen.getByLabelText('Project details'), '2-level basement, approx. 8,000 sq ft plot');
    if (website) fireEvent.change(document.getElementById('f-website'), { target: { value: website } });
    await user.click(screen.getByRole('button', { name: 'Send enquiry' }));
  };
  const whatsappText = (link) => new URL(link.getAttribute('href')).searchParams.get('text');

  const enableEmail = () => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'service_test');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'template_test');
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'public_test');
  };

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('without email set up, offers WhatsApp and email with the exact enquiry text', async () => {
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView');
    const user = userEvent.setup();
    renderPage();
    await fillAndSend(user);
    const whatsapp = await screen.findByRole('link', { name: 'Send on WhatsApp' });
    expect(scroll).toHaveBeenCalled();
    scroll.mockRestore();
    expect(whatsapp.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/919901039765\?text=/);
    expect(whatsappText(whatsapp)).toBe(EXPECTED);
    const mail = new URL(screen.getByRole('link', { name: 'Or send it by email' }).getAttribute('href'));
    expect(mail.pathname).toBe('pm@rspenterprises.net');
    expect(mail.searchParams.get('body')).toBe(EXPECTED);
  });

  it('emails the exact enquiry text through EmailJS and confirms to the visitor', async () => {
    enableEmail();
    const fetchMock = vi.fn().mockResolvedValue(new Response('OK', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    renderPage();
    await fillAndSend(user);
    expect(await screen.findByText(/Your enquiry has been emailed to our team/)).toBeInTheDocument();
    const [url, request] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.emailjs.com/api/v1.0/email/send');
    const body = JSON.parse(request.body);
    expect(body).toMatchObject({ service_id: 'service_test', template_id: 'template_test', user_id: 'public_test' });
    expect(body.template_params.message).toBe(EXPECTED);
    expect(body.template_params.subject).toBe('Website enquiry – Excavation & rock breaking – Ramesh Kumar');
    expect(body.template_params.customer_email).toBe('ramesh@abcbuilders.com');
    expect(whatsappText(screen.getByRole('link', { name: 'Also send on WhatsApp' }))).toBe(EXPECTED);
    expect(screen.getByLabelText('Full name')).toHaveValue('');
  });

  it('falls back to WhatsApp and phone if the email service fails', async () => {
    enableEmail();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('Bad request', { status: 400 })));
    const user = userEvent.setup();
    renderPage();
    await fillAndSend(user);
    expect(await screen.findByText(/couldn't send your enquiry by email/)).toBeInTheDocument();
    expect(whatsappText(screen.getByRole('link', { name: 'Send on WhatsApp' }))).toBe(EXPECTED);
    const notice = screen.getByRole('status');
    expect(within(notice).getByRole('link', { name: 'Call 99010 39765' })).toHaveAttribute('href', 'tel:+919901039765');
  });

  it('does not send anything when the hidden spam-trap field is filled', async () => {
    enableEmail();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    renderPage();
    await fillAndSend(user, { website: 'spam.example' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  describe('with reCAPTCHA switched on in EmailJS', () => {
    // Invisible reCAPTCHA: execute() runs the check and Google calls back with a token (or an error).
    const mockRecaptcha = (token) => {
      vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', 'site-key-test');
      let options;
      const grecaptcha = {
        render: vi.fn((box, opts) => {
          options = opts;
          return 0;
        }),
        execute: vi.fn(() => (token ? options.callback(token) : options['error-callback']())),
        reset: vi.fn(),
      };
      vi.stubGlobal('grecaptcha', grecaptcha);
      return grecaptcha;
    };

    it('renders an invisible check with the site key', async () => {
      enableEmail();
      const grecaptcha = mockRecaptcha('token-123');
      renderPage();
      await waitFor(() => expect(grecaptcha.render).toHaveBeenCalled());
      expect(grecaptcha.render.mock.calls[0][1]).toMatchObject({ sitekey: 'site-key-test', size: 'invisible' });
    });

    it('falls back to WhatsApp and sends no email when the security check fails', async () => {
      enableEmail();
      const grecaptcha = mockRecaptcha('');
      const fetchMock = vi.fn();
      vi.stubGlobal('fetch', fetchMock);
      const user = userEvent.setup();
      renderPage();
      await waitFor(() => expect(grecaptcha.render).toHaveBeenCalled());
      await fillAndSend(user);
      expect(await screen.findByText(/couldn't send your enquiry by email/)).toBeInTheDocument();
      expect(whatsappText(screen.getByRole('link', { name: 'Send on WhatsApp' }))).toBe(EXPECTED);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('sends the reCAPTCHA token and the {{name}} / {{mobile}} values with the email', async () => {
      enableEmail();
      const grecaptcha = mockRecaptcha('token-123');
      const fetchMock = vi.fn().mockResolvedValue(new Response('OK', { status: 200 }));
      vi.stubGlobal('fetch', fetchMock);
      const user = userEvent.setup();
      renderPage();
      await waitFor(() => expect(grecaptcha.render).toHaveBeenCalled());
      await fillAndSend(user);
      expect(await screen.findByText(/Your enquiry has been emailed to our team/)).toBeInTheDocument();
      const params = JSON.parse(fetchMock.mock.calls[0][1].body).template_params;
      expect(params['g-recaptcha-response']).toBe('token-123');
      expect(params).toMatchObject({ name: 'Ramesh Kumar', mobile: '98450 12345', message: EXPECTED });
      expect(grecaptcha.reset).toHaveBeenCalled();
    });
  });
});
