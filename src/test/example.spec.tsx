import { render, screen } from '@/lib/teste-utils';

describe('Exemplo', () => {
  it('deve passar', () => {
    render(<div>Teste</div>);

    expect(screen.getByText('Teste')).toBeInTheDocument();
  });
});
