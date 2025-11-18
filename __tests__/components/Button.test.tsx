import { render, screen, fireEvent } from '@testing-library/react-native';
import { Text, TouchableOpacity } from 'react-native';

// Simple Button component for testing
function Button({ children, onPress }: { children: string; onPress?: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} testID="button">
      <Text>{children}</Text>
    </TouchableOpacity>
  );
}

describe('Button Component', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeTruthy();
  });

  it('handles press events', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(<Button onPress={onPress}>Submit</Button>);

    fireEvent.press(getByTestId('button'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
