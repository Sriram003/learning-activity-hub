import { render, screen } from '@testing-library/react';
// FIX: Import vitest functions to make them available in the test file.
import { describe, it, expect } from 'vitest';
import Header from './Header';

// A test suite for the Header component
describe('Header', () => {
    
  // A single test case
  it('should render the main title correctly', () => {
    // 1. Arrange: Render the component with the necessary props
    render(<Header currentTheme="light" toggleTheme={() => {}} />);

    // 2. Act: Find the element on the screen. In this case, we're looking for an element with the text "Learning Activities".
    const titleElement = screen.getByText(/Learning Activities/i);

    // 3. Assert: Check if the element was found in the document.
    expect(titleElement).toBeInTheDocument();
  });

});