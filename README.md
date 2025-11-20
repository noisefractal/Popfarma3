1. Pré-requisitos (antes de abrir o VS Code)
1.1. Instalar Node.js
Acesse o site oficial do Node.js.


Baixe a versão LTS (Long Term Support).


Instale normalmente (next, next, finish).


Depois, confirme no terminal:
node -v
npm -v

Se aparecerem versões (por ex. v20 e 10), está ok.
1.2. Instalar VS Code
Baixe e instale o Visual Studio Code.


Extensões recomendadas:


TypeScript React (TSX)


Expo Tools / React Native Tools

1.3. Instalar o app Expo Go no celular
No seu celular:
Abra a App Store (iOS) ou Play Store (Android)


Procure por “Expo Go”


Instale


É esse app que vai abrir o seu projeto quando você escanear o QR Code do expo start.
2. Preparar o projeto localmente
Como reimportar (usar o arquivo de volta no Supabase)
2.1. Ajustar o arquivo antes
Se você quiser usar o CSV pra inserir dados de volta no Supabase:
Garanta que a primeira linha do CSV é o nome das colunas:


Ex.: id,name,cnpj,contact_phone,contact_email


Confira se:


Os tipos batem (número onde é número, texto onde é texto).


Se tiver id auto-incremento, normalmente você não precisa mandar esse campo ao inserir novos registros (pode remover a coluna id se quiser deixar o banco gerar).


3.2. Importar de volta
No painel Supabase, vá em Table Editor.


Clique na tabela onde quer jogar o CSV (ex.: products).


Na parte de cima, procure algo como Import data ou Insert row from file.


Selecione o CSV.


Mapeie as colunas:


Confirme que cada coluna do CSV está ligada à coluna certa da tabela.


Confirme a importação.

2.1. Baixar ou copiar o projeto
GitHub:
git clone  https://github.com/noisefractal/Popfarma3



Se você já tem uma pasta zip:
Extraia o .zip em alguma pasta (por exemplo Documentos/PopFarmaApp).


2.2. Entrar na pasta do projeto (cd)
Abra o terminal (ou o terminal do próprio VS Code) e navegue até a pasta do projeto.
Exemplo:
cd caminho/para/sua/pasta/PopFarmaApp


Esse passo é essencial: se você rodar npm install no lugar errado, não vai instalar as dependências do projeto.

3. Instalando os node_modules (dependências)
Você já tem um package.json que contém todas as dependências (React, React Native, Expo, Supabase, React Navigation, etc.).
3.1. Comando para instalar tudo
Dentro da pasta do projeto (já com o cd certo):
npm install

4. Configurando o Supabase (variáveis de ambiente)
Você já tem @supabase/supabase-js no package.json, então em algum lugar do projeto você deve ter algo tipo:
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


5. Rodando o projeto com Expo
5.1. Iniciar o servidor do Expo
No terminal, ainda na pasta do projeto:
npm start

ou, equivalente:
npx expo start

Isso vai:
Abrir a interface do Expo no terminal (ou no navegador)


Mostrar um QR Code


5.2. Abrir o app no celular com Expo Go
Certifique-se de que o PC e o celular estão na mesma rede Wi-Fi.


Abra o app Expo Go no celular.


No Android: use a opção de scan QR code dentro do próprio app.
 No iOS: você pode usar a câmera para ler o QR code.


Ao escanear o QR code, o Expo Go vai:


Baixar o bundle do seu app


Rodar o PopFarmaApp no próprio celular


6. Documentação.
 Pré-requisitos
Node.js (versão LTS)


npm (instalado junto com o Node)


VS Code


App Expo Go instalado no celular (App Store / Play Store)

Instalando dependências
# Instalar todas as dependências listadas em package.json
npm install

Isso vai criar a pasta node_modules automaticamente.
 Configurando Supabase
Acesse o painel do Supabase.


Vá em Project Settings → API.


Copie:


Project URL


anon public key


Crie um arquivo .env na raiz do projeto com:


EXPO_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=chave_anon_publica_aqui
 Rodando o projeto
# Iniciar o servidor do Expo
npm start
# ou
npx expo start

Um QR Code será exibido.


Com o app Expo Go no celular:


Escaneie o QR Code.


O app será carregado no dispositivo.
