# PopFarmaApp

Aplicativo mobile de farmácia feito em **React Native + Expo**, usando **Supabase** como backend (banco de dados + storage de imagens + API's).

---

## 1. Pré-requisitos

Antes de tentar rodar o app, instale:

1. **Node.js (LTS)**  
   - Baixe do site oficial do Node.js (versão LTS).  
   - Depois de instalar, confirme no terminal:
     ```bash
     node -v
     npm -v
     ```

2. **pasta .zip**

- Extraia o .zip em uma pasta (por exemplo: C:\Users\seu_usuario\PopFarmaApp).

3. **VS Code**  
   - É o editor utilizado para abrir e editar o projeto.
   - No VS Code:

File > Open Folder...

Selecione a pasta do projeto.  

4. **Expo / Ambiente React Native**
   - No celular Android/iOS, instale o app **Expo Go** na loja.
   - No PC, você pode usar:
     - um **emulador Android** (Android Studio), ou  
     - o próprio celular, lendo o QR Code do Expo.

5. **No terminal integrado do VS Code:**

cd <NOME-DA-PASTA-DO-PROJETO> (PopFarmaApp)

6. **Instalar as dependências (node_modules)**
   - npm install

7. **Como rodar o aplicativo (Expo)**
7. 1. **Iniciar o servidor do Expo**

Na pasta do projeto(no terminal):
npx expo start


Isso vai abrir o Metro Bundler (servidor de desenvolvimento) no terminal e/ou no navegador (localhost:19002).

7. 2. **Rodar no celular (Expo Go)**

Com o Metro Bundler rodando, você verá um QR Code no terminal ou no navegador.

No celular:

Abra o app Expo Go.

Escaneie o QR Code.

O app será carregado no seu celular.
8. **Para acessar o servidor do SupaBase**
só precisa da URL supabase e do SUPABASE_ANON_KEY. 

Tudo já está configurado no: **// src/supabaseClient.ts** caso crie outro servidor será necessário substituir as informações.
import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://xfevueceqrmuordfaqfc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhmZXZ1ZWNlcXJtdW9yZGZhcWZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1MTQ0NzksImV4cCI6MjA3OTA5MDQ3OX0.V10XwO6ELg6K4L2Uq8JUvrbF53whQieW_NrJWGeh_rE';
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn('⚠️ SUPABASE_URL ou SUPABASE_ANON_KEY não configurados em src/supabaseClient.ts');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

Também vou deixar disponível os arquivos para baixar os dados do SupaBase.



**Em caso de erro na hora de criar a conta utilize a conta de teste:**
Email: popfarma@gmail.com 
senha: 123456
