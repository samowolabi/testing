import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Product from './Product';


// TO RUN TESTS FOR THIS FILE, USE THE COMMAND:
// ```bash
// npm test -- --testPathPattern=Product.test.tsx
// ```

// Mock CSS modules
jest.mock('./product.module.css', () => ({
    nav: 'nav',
    header: 'header',
    headerContainer: 'headerContainer',
    heroSectionText: 'heroSectionText',
    heroSectionImage: 'heroSectionImage',
    buyNowContainer: 'buyNowContainer',
    learnMore: 'learnMore',
    main: 'main',
    mainContainer: 'mainContainer',
    featuresGrid: 'featuresGrid',
    featureCard: 'featureCard',
    featuredCardImage: 'featuredCardImage',
    featureCardText: 'featureCardText',
    footer: 'footer',
    footerContainer: 'footerContainer',
    footerSection: 'footerSection',
    appLogos: 'appLogos',
    button: 'button',
    primary: 'primary',
    secondary: 'secondary',
}));

describe('Product Component', () => {
    beforeEach(() => {
        render(<Product />);
    });

    describe('Core Content', () => {
        test('renders main heading', () => {
            expect(screen.getByText("Coocoo's")).toBeInTheDocument();
            expect(screen.getByText('Scooter')).toBeInTheDocument();
        });

        test('renders product description', () => {
            expect(screen.getByText(/Simple and sleek design with users in mind/)).toBeInTheDocument();
        });

        test('renders all feature sections', () => {
            expect(screen.getByText('Long-lasting Battery')).toBeInTheDocument();
            expect(screen.getByText('Durable Build')).toBeInTheDocument();
            expect(screen.getByText('Safety First')).toBeInTheDocument();
        });
    });

    describe('Navigation', () => {
        test('renders logo and navigation links', () => {
            expect(screen.getByAltText('CooCoo Logo')).toBeInTheDocument();
            expect(screen.getByText('Products')).toBeInTheDocument();
            expect(screen.getByText('About')).toBeInTheDocument();
        });

        test('renders auth buttons', () => {
            expect(screen.getByText('Log In')).toBeInTheDocument();
            expect(screen.getByText('Sign up')).toBeInTheDocument();
        });
    });

    describe('User Interactions', () => {
        test('auth buttons are clickable', () => {
            const loginButton = screen.getByText('Log In');
            const signUpButton = screen.getByText('Sign up');

            fireEvent.click(loginButton);
            fireEvent.click(signUpButton);

            expect(loginButton).toBeInTheDocument();
            expect(signUpButton).toBeInTheDocument();
        });
    });

    describe('Essential Accessibility', () => {
        test('has semantic structure', () => {
            expect(screen.getByRole('navigation')).toBeInTheDocument();
            expect(screen.getByRole('main')).toBeInTheDocument();
            expect(screen.getByRole('contentinfo')).toBeInTheDocument();
        });

        test('images have alt text', () => {
            const images = screen.getAllByRole('img');
            images.forEach(img => {
                expect(img).toHaveAttribute('alt');
            });
        });
    });

    describe('Contact Information', () => {
        test('renders contact details', () => {
            expect(screen.getByText('support@example.com')).toBeInTheDocument();
            expect(screen.getByText('+1 (234) 567-890')).toBeInTheDocument();
            expect(screen.getByText('13th Street, New York, USA')).toBeInTheDocument();
        });
    });
});