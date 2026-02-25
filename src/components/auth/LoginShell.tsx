import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

interface LoginShellProps {
  onLogin: (username: string, password: string) => Promise<void>;
  error?: string;
}

export const LoginShell: React.FC<LoginShellProps> = ({ onLogin, error }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('mission123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    setIsLoading(true);
    try {
      await onLogin(username, password);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="ambient" aria-hidden="true" />
      
      <Card className="w-full max-w-[460px] p-6 animate-fade-in">
        <div className="text-center mb-6">
          <p className="eyebrow mb-2">Mission Control</p>
          <h1 className="font-condensed text-3xl md:text-4xl font-bold mb-3">
            Operations Console
          </h1>
          <p className="muted text-sm">
            Acesso rápido para gestão de execução, blockers e qualidade operacional.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <Input
            label="Usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Usuário"
            required
          />

          <Input
            label="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            required
          />

          {error && (
            <div className="feedback feedback-error text-center">
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="muted text-xs">
            Credenciais de teste: admin / mission123
          </p>
        </div>
      </Card>
    </div>
  );
};
