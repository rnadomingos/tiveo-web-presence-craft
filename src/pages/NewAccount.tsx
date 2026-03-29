import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

//  const API_TOKEN = '459b5f3aca284019e4ee3cf9d48bd9f2';

const API_BASE_URL = 'https://zabbix.tiveo.com.br/tomticket/api-proxy.php';

interface Organization {
  id_organizacao: string;
  nome: string;
}

const NewAccount = () => {
  const navigate = useNavigate();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    nome: '',
    cpf: '',
    telefone: '',
    email: '',
    id_organizacao: '',
  });

  useEffect(() => {
    const fetchOrganizations = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_BASE_URL}?action=organizacoes`
        );
        const json = await res.json();
        if (json.data) {
          setOrganizations(json.data);
        }
      } catch (error) {
        console.error('Erro ao carregar organizações:', error);
        toast.error('Erro ao carregar organizações.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrganizations();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === 'cpf') {
      const digits = value.replace(/\D/g, '').slice(0, 11);
      setForm((prev) => ({ ...prev, cpf: digits }));
      return;
    }

    if (name === 'telefone') {
      const digits = value.replace(/\D/g, '').slice(0, 11);
      setForm((prev) => ({ ...prev, telefone: digits }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.nome || !form.cpf || !form.email || !form.id_organizacao) {
      toast.error('Preencha todos os campos obrigatórios.');
      return;
    }

    if (form.cpf.length !== 11) {
      toast.error('CPF deve conter 11 dígitos.');
      return;
    }

    const org = JSON.parse(form.id_organizacao);

    const sigla = org.nome
      .split(" ")
      .filter(p => p.length > 0)
      .map(p => p.length <= 2 ? p.toUpperCase() : p[0].toUpperCase())
      .join("");

    setSubmitting(true);
    try {
      const res = await fetch(
        `${API_BASE_URL}?action=criar_cliente`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identificador: `${sigla}${form.cpf}`,
            nome: form.nome,
            telefone: form.telefone,
            email: form.email,
            id_organizacao: org.id_organizacao
          }),
        }
      );

      const data = await res.json();

      if (data.erro == false) {
        toast.success("Sucesso!", {
          description: "Conta criada!",
          duration: 5000, // Optional: set duration in milliseconds (default is 4000ms)
        });
        
        setForm({ nome: '', cpf: '', telefone: '', email: '', id_organizacao: '' });
        
        const url_recuperacao = `${API_BASE_URL}?action=recuperar_senha`;

        const res2 = await fetch(
          url_recuperacao, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
              email: form.email
          })
        });

        const data_recupera_senha = await res2.json()
        
        if (data_recupera_senha.statusCode == 200) {
          toast.info("E-mail enviado!", {
            description: "Acesse seu e-mail para troca a senha de acesso.",
            duration: 5000, // Optional: set duration in milliseconds (default is 4000ms)
          });

        } else {
          toast.warning(`Erro ao criar conta. ${data?.mensagem}`);
        }
      } else {
        toast.error(`Erro ao criar conta. ${data?.mensagem}`);
      }
    } catch (error) {
      console.error('Erro ao criar conta:', error);
      toast.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="container max-w-2xl mx-auto px-4">
          <h3 className="text-2xl font-semibold text-foreground mb-2">
            Nova Conta
          </h3>
          <hr className="border-border mb-8" />

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="nome">
                Nome <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nome"
                name="nome"
                placeholder="Informe seu nome"
                value={form.nome}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cpf">
                CPF <span className="text-destructive">*</span>
              </Label>
              <Input
                id="cpf"
                name="cpf"
                placeholder="Somente números"
                value={form.cpf}
                onChange={handleChange}
                maxLength={11}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefone">
                Telefone <span className="text-destructive">*</span>
              </Label>
              <Input
                id="telefone"
                name="telefone"
                placeholder="Informe seu telefone"
                value={form.telefone}
                onChange={handleChange}
                maxLength={11}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                E-mail <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Informe seu e-mail"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="organizacao">
                Organização <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.id_organizacao}
                onValueChange={(val) =>
                  setForm((prev) => ({ ...prev, id_organizacao: val }))
                }
                required
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={
                      loading ? 'Carregando...' : 'Selecione a empresa'
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {organizations.map((org) => (
                    <SelectItem
                      key={org.id_organizacao}
                      //value={org.id_organizacao}
                      value={JSON.stringify(org)}
                    >
                      {org.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <hr className="border-border" />

            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/')}
              >
                Voltar
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewAccount;
