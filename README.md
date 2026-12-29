# PORTAL-HUB

Repositório de desenvolvimento do **Hub Notícias**, portal jornalístico voltado ao Piauí, Brasil e mundo.

> **Status:** código do portal incluído em `index.html`. A atualização do GitHub não configura hospedagem nem publicação automática.

## Versão incluída

- 41 notícias com fotografias, resumos editoriais, datas e acesso às publicações originais.
- Quatro enquetes, com indicação das encerradas e votação na publicação original.
- Identificação editorial como Hub Notícias.
- Menu lateral expansível, busca, destaque e leitura dos resumos em janela interna.
- Política, Policial, Educação, Internacional, Esportes e Emprego: seis matérias por editoria; Segurança: quatro; Economia: uma.
- As notícias anteriores foram preservadas. O acervo internacional mantém suas datas originais.

## Como visualizar

Abra `index.html` em um navegador. O arquivo inclui os estilos, o código da interface e os dados editoriais. As fotografias de notícias são carregadas dos endereços originais e dependem de conexão à internet. Não há etapa de compilação.

## Editorias e navegação

O menu lateral preserva as categorias preexistentes. Nem todas as editorias têm matérias nesta seleção inicial.

### Grupo principal: Notícias e Opinião

Política, Economia, Opinião, Brasil, Mundo, Cidadania, Ideias, Agronegócio, Saber e Últimas Notícias.

### Editorias preservadas do HUB

Cidades, Polícia, Policial, Segurança, Esportes, Curiosidades, Brasília em Foco, Saúde, Tecnologia, Meio Ambiente, Cultura, Educação, Internacional, Emprego, Geral, Motivação e Espaço do Empreendedor, além das editorias do grupo principal.

### Serviços

Municípios do Piauí, enquetes, oportunidades de emprego e qualificação, loterias e HUB Solidário. Serviços ainda sem integração exibem seu estado ou acesso à fonte responsável.

### Institucional

O plano institucional prevê Ler e Pensar, Fale Conosco, Termos de Uso e Política de Privacidade. A versão atual mantém os elementos institucionais do HTML recebido; o plano completo permanece documentado em `docs/FLUXO_EDITORIAL.md`.

## Fluxo editorial

Nesta versão, as matérias estão incorporadas ao HTML; não existe atualização automática do acervo. Cada cartão abre um resumo editorial, com fotografia, crédito disponível e link à publicação original. A busca e as listagens consultam os 41 registros incluídos.

O fluxo futuro de cadastro → associação à categoria → atualização da home depende de integração com um sistema editorial. Nenhuma conexão com banco de dados ou painel de publicação foi configurada por esta atualização.

## Conteúdo e créditos

Os textos incorporados são resumos editoriais; não reproduzem integralmente as reportagens originais. Os links de origem e os créditos disponíveis das imagens foram preservados. A identificação do Hub na interface designa a seleção e os resumos editoriais, não a autoria da apuração de terceiros.

## Controle de alterações

1. Preservar o histórico e os conteúdos existentes.
2. Revisar o resultado antes de alterações de hospedagem ou publicação.
3. Não excluir matérias nem implantar o portal sem autorização expressa.
4. Registrar alterações e conferir links, categorias e integridade dos arquivos.

## Registro da atualização

**HUB-009 — sincronização do GitHub**  
**Data:** 08/11/2026, 22:56 (Brasília).  
**Motivo:** enviar ao repositório a versão editorial solicitada pelo responsável.  
**Base:** HUB-008, de 08/11/2026, 22:48 (Brasília).

- [x] Incluir o portal como `index.html`.
- [x] Preservar as 41 notícias e as quatro enquetes.
- [x] Atualizar esta documentação.
- [x] Conferir a sintaxe JavaScript e a integridade do HTML enviado.
- [ ] Configurar hospedagem e publicar o portal.

Referência histórica do planejamento: `HUB-MENU-20261108-01` (provisória, conforme registro original).


## HUB-010 — publicação editorial de Política
**Data:** 10/11/2026, 14h02 (horário de Brasília).
**Código:** PUB-HUB-010-10112026-MORAES.
**Status:** implantação do GitHub Pages concluída; acesso público ainda sujeito a propagação/cache.
**Motivo:** publicar matéria autoral e destacá-la na homepage sem alterar as 41 notícias anteriores e as quatro enquetes.

- [x] Matéria de Política sobre articulações parlamentares envolvendo impeachment de Alexandre de Moraes em 2027.
- [x] Revisão dos nomes citados e contextualização da próxima legislatura.
- [x] Fontes originais identificadas (Gazeta do Povo, Senado Federal e Lei nº 1.079/1950).
- [x] Página dedicada, capa ilustrativa original em SVG e bloco de destaque responsivo na home.
- [x] Fluxo de publicação do GitHub Pages atualizado preservando o `index.html` no repositório.
- [x] Execução do GitHub Actions 42860681411 finalizada com sucesso.
- [ ] Conferência visual em navegadores desktop/mobile e teste de compartilhamento com imagem raster.
**Observação:** o Supabase do HUB ainda não está conectado ao portal estático; a nova matéria não foi inserida no acervo dinâmico da categoria Política.


## HUB-011 — atualização da capa cinematográfica
**Data:** 10/11/2026, 14h43 (Brasília).
**Código:** ATU-IMG/HUB-10112026-0143-011.
**Projeto:** Portal HUB NOTÍCIA.
**Objetivo:** substituir a ilustração provisória pela arte cinematográfica que o responsável escolheu.
**Status:** implementado no repositório e implantação do GitHub Pages confirmada pela execução 42867560676 (sucesso). Conferência visual independente em navegador não confirmada.

- [x] Imagem escolhida preservada e otimizada em AVIF (1448×1086), armazenada em `assets/capa-congresso-moraes.avif`.
- [x] Imagem principal atualizada em `artigos/impeachment-moraes-senado-2027.html`.
- [x] Imagem do destaque da homepage atualizada em `destaque-impeachment-moraes.js`.
- [x] Texto, categoria e acervo original preservados.
- [x] Rotina temporária de importação removida após salvar o arquivo definitivo.
- [x] Implantação de GitHub Pages concluída com sucesso para o commit da atualização do destaque.
- [ ] Conferência visual efetiva em celular e computador.
- [ ] Teste de prévia social (a propriedade Open Graph utiliza AVIF; compatibilidade depende do aplicativo).
**Motivo da alteração:** adequar a apresentação da notícia à imagem aprovada pelo responsável.


## HUB-012 — headline e revisão editorial
**Data:** 10/11/2026, 16h01 (Brasília).
**Código:** ATU-RED/HUB-10112026-1601-012.
**Projeto:** HUB NOTÍCIA.
**Motivo:** aplicar a manchete aprovada e consolidar a notícia de Política com informações atribuídas a fontes verificáveis.
**Status:** concluído no repositório e implantado pelo GitHub Pages (GitHub Actions #42880903431, sucesso); verificação visual pública em navegador não disponível nesta sessão.

- [x] Manchete iniciando por “Saiba quem são os 10 senadores…” aplicada no artigo, no título HTML e na prévia Open Graph.
- [x] Subtítulo jornalístico e texto completo revisados e formatados com trechos importantes em destaque.
- [x] Lista dos dez parlamentares e distinção entre mandatos atuais e a legislatura de 2027 verificadas com fontes.
- [x] Matéria contextualiza tramitação, oposição, disputa pela Mesa e a ausência de impeachment aprovado.
- [x] Capa cinematográfica escolhida preservada em `assets/capa-congresso-moraes.avif` (correspondência visual com a imagem apresentada).
- [x] Destaque da página inicial atualizado com a nova manchete, mantendo o link para a notícia.
- [x] Deploy executado com sucesso; acervo anterior do index.html preservado.
- [ ] Conferência visual em desktop/celular e verificação de prévia social em aplicativos externos.
**Nota:** a matéria permanece publicada por página estática; sem inserção na base editorial Supabase.


## HUB-013 — ajuste de enquadramento da imagem no artigo e destaque
**Data:** 10/11/2026, 16h07 (Brasília).
**Código:** ATU-IMG/HUB-10112026-1607-013.
**Projeto:** HUB NOTÍCIA.
**Motivo:** corrigir o corte da imagem cinematográfica na matéria de Política e no destaque da página inicial, sem alterar a arte e sem modificar outros conteúdos.
**Status:** alteração concluída no repositório e implantação GitHub Pages nº 42881936677 concluída com sucesso. Conferência visual independente em dispositivos reais pendente.

- [x] Corrigir a capa da notícia: `height:auto`, `object-fit:contain`, proporção original sem recorte e sem deformação.
- [x] Corrigir o destaque da home: remover restrições de altura, trocar `cover` por `contain` e centralizar a imagem.
- [x] Remover o corte forçado de 175 pixels em dispositivos móveis; a imagem agora adapta sua altura.
- [x] Preservar a imagem cinematográfica aprovada em `assets/capa-congresso-moraes.avif`.
- [x] Preservar a headline, texto, menu e acervo existente.
- [x] Conferir os arquivos modificados e o resultado de sucesso da implantação.
- [ ] Testar visualmente em navegadores desktop e celular após propagação do Pages.


## HUB-016 — redução dos ícones sociais no cabeçalho
**Data:** 10/11/2026, 20h25 (Brasília).
**Código:** ATU-CAB/HUB-10112026-2025-016.
**Projeto:** HUB NOTÍCIA.
**Motivo:** reduzir o tamanho visual dos cinco ícones sociais acima da busca após retorno do responsável.
**Status:** publicação GitHub Pages confirmada com sucesso (run 42923206453); conferência visual em dispositivos reais pendente.

- [x] Redimensionar contêineres dos ícones no desktop de 31 para 23 px.
- [x] Redimensionar contêineres dos ícones no mobile de 28 para 22 px e em telas estreitas de 26 para 20 px.
- [x] Reduzir o pictograma interno e o espaçamento entre os cinco ícones.
- [x] Manter os ícones acima da pesquisa e preservar busca, menu e conteúdo das matérias.
- [x] Renovar cache do script do cabeçalho para a versão v=016.
- [ ] Confirmar visualmente a renderização desktop/mobile após deploy.


## HUB-017 — elevação discreta dos ícones sociais
**Data:** 10/11/2026, 20h29 (Brasília).
**Código:** ATU-CAB/HUB-10112026-2029-017.
**Projeto:** HUB NOTÍCIA.
**Motivo:** elevar ligeiramente os ícones sociais no canto superior direito, mantendo seu tamanho reduzido e o campo de pesquisa inalterado.
**Status:** implantação GitHub Pages nº 42923744821 concluída com sucesso; conferência visual em dispositivos reais ainda pendente.

- [x] Elevar os ícones em 5px no desktop.
- [x] Ajustar o posicionamento mobile de -35px para -40px, equivalente a 5px acima.
- [x] Preservar os tamanhos anteriores dos cinco ícones (23px desktop, 22px celular, 20px telas pequenas).
- [x] Manter as redes acima da busca, no lado direito.
- [x] Preservar menu, busca e notícias.
- [x] Atualizar versão de cache do script do cabeçalho para v=017.
- [x] Confirmar sucesso do deploy nº 42923744821.
- [ ] Conferir visualmente em desktop/mobile.


## HUB-018 — ajuste fino da altura dos ícones sociais
**Data:** 10/11/2026, 20h34 (Brasília).
**Código:** ATU-CAB/HUB-10112026-2034-018.
**Projeto:** HUB NOTÍCIA.
**Motivo:** atender à solicitação de subir um pouco mais os cinco ícones sociais acima da busca.
**Status:** implantação GitHub Pages nº 42924397493 concluída com sucesso; verificação visual em dispositivos reais pendente.

- [x] Elevar o bloco de redes sociais em mais 7 px (desktop: top de -5px para -12px).
- [x] Elevar o bloco em mais 7 px no celular (top de -40px para -47px).
- [x] Manter tamanhos aprovados dos ícones, disposição horizontal, cores e espaçamento.
- [x] Preservar campo Buscar, menu, publicações e acervo existente.
- [x] Atualizar cache do script para v=018.
- [x] Confirmar GitHub Pages nº 42924397493 concluído com sucesso.
- [ ] Conferir visualmente em desktop e dispositivos móveis.


## HUB-019 — alinhamento fino da logo e dos ícones de redes sociais
**Data:** 10/11/2026, 20h42 (Brasília).
**Código:** ATU-CAB/HUB-10112026-2042-019.
**Projeto:** HUB NOTÍCIA.
**Objetivo:** descer discretamente a logo HUB NOTÍCIA e subir um pouco os cinco ícones de redes sociais, sem mexer nas notícias ou na barra de busca.
**Status:** implantação GitHub Pages nº 42925600169 concluída com sucesso; conferência visual em celular e computador pendente.

- [x] Descer a logo 6 px com `position:relative;top:6px` no elemento `header .hub-mainhead .brand-link`.
- [x] Subir os ícones mais 5 px (posição desktop de -12px para -17px e mobile de -47px para -52px).
- [x] Preservar os tamanhos dos ícones, a ordem e as cores do WhatsApp, Instagram, X, YouTube e Facebook.
- [x] Preservar campo Buscar, menu e acervo editorial.
- [x] Renovar cache do script do cabeçalho para v=019.
- [x] Confirmar deploy nº 42925600169 (concluído com sucesso).
- [ ] Verificação visual em dispositivos desktop e mobile.


## HUB-022 — cinco matérias de 23/12/2026
**Código:** PUB-RED/HUB-23122026-2319-022.
**Data:** 23/12/2026, 23:19 (Brasília).
**Motivo:** publicar cinco novas sínteses editoriais do HUB NOTÍCIA, com fontes transparentes, destaques em negrito, imagens ilustrativas próprias geradas por IA e páginas internas.

- Cidades: Fim de ano em Esperantina: saiba quando a prefeitura volta a atender
- Segurança: Vai pegar a estrada? PRF reforça fiscalização durante o Natal
- Educação: 31 alunos do Piauí vivenciam ensino e inovação nos Estados Unidos
- Esportes: Atlético Piauiense faz cinco gols em teste de preparação para 2027
- Cidades: UFPI prepara voluntários para levar ações comunitárias a Demerval Lobão

- [x] Preservadas as 41 notícias anteriores na base estática e as quatro enquetes.
- [x] Cinco registros adicionais na home, nas buscas e nas editorias, abrangendo Cidades, Segurança, Educação e Esportes.
- [x] Páginas internas com crédito Redação HUB NOTÍCIA, fonte consultada Conecta Piauí e imagens ilustrativas identificadas.
- [x] Sintaxe JavaScript e quantidade de registros validadas antes da implantação.
- [x] Implantação GitHub Pages nº 51490412316 concluída com sucesso.
- [x] Página pública conferida: cinco imagens carregadas na home, cinco matérias abertas pelas respectivas chamadas, negritos e créditos presentes.
- [ ] Conferência em dispositivo móvel físico.

**Observação:** publicação por HTML e GitHub Pages; não altera o banco de dados Supabase.


## HUB-023 — ordenação cronológica dos destaques
**Código:** ATU-ORDEM/HUB-23122026-2322-023.
**Data:** 23/12/2026, 23:22 (Brasília).
**Motivo:** manter a notícia de publicação mais recente como destaque principal, seguida pelas próximas quatro; deslocar o destaque histórico de 10/11 para o acervo, preservando a matéria.

- [x] Regra existente de ordenação decrescente por data mantida para a Notícia do Dia, chamadas secundárias e Últimas Notícias.
- [x] Destaque histórico transferido para depois de Outras Notícias, sem excluir conteúdo.
- [x] Proteção contra posicionamento antigo em cache aplicada no HTML.
- [x] Implantação GitHub Pages 51490991503 concluída com sucesso.
- [x] Home pública verificada: notícia de Esperantina no destaque principal, outras quatro novas na sequência e notícia antiga abaixo.
**Status:** concluído e verificado em navegador.


## HUB-024 — campanha Natal de Sonho e Luz
**Código:** ATU-NATAL/HUB-23122026-2326-024.
**Data:** 23/12/2026, 23:26 (Brasília).
**Motivo:** reutilizar o GIF natalino e o vídeo fornecido pelo responsável, no HUB NOTÍCIA, mantendo o Fort Notícia inalterado.

- [x] GIF de 728 × 90 inserido no espaço institucional acima da Notícia do Dia.
- [x] Vídeo posicionado logo após os cinco novos destaques; controles, sem reprodução automática, proporção responsiva.
- [x] Arquivos existentes referenciados pelos endereços de mídia do Fort Notícia, sem duplicar ou alterar os originais.
- [x] Publicação GitHub Pages nº 51491459732 confirmada.
- [x] Home pública verificada: banner carregado, vídeo pronto para reprodução (1920 × 1080, 30,63 s), cinco notícias preservadas no topo. A reprodução sonora não foi acionada.
**Status:** concluído.


## HUB-025 — três matérias do Governo do Piauí e carrossel institucional
**Código:** PUB-GOV-CAR/HUB-23122026-2332-025.
**Data:** 23/12/2026, 23:32 (Brasília).
**Motivo:** incorporar notícias atualizadas de fonte oficial e as duas campanhas enviadas, junto com o Natal, sem alterar o Fort Notícia.

- [x] Três novas sínteses, com fonte oficial atribuída, títulos próprios, negritos, imagens ilustrativas geradas por IA e páginas internas.
- [x] Novas matérias no topo por data de publicação; as 46 anteriores e quatro enquetes preservadas.
- [x] Carrossel institucional de três banners: Natal de Sonho e Luz; Matrículas Seduc 2027; Ei, Mermã, Não Se Cale. Alternância automática de 10 segundos, com navegação e pausa manuais. Imagens originais enviadas preservadas sem recorte.
- [x] Vídeo natalino mantido abaixo dos destaques.
- [x] Implantação e validação pública confirmadas (GitHub Pages 51492664621).
- [x] As três capas carregaram, páginas internas abriram, fontes oficiais e negritos conferidos. As três campanhas carregaram, avanço manual testado e rotação real medida em 9,994 segundos. Carrossel corrigido por commit be8c8765. Vídeo mantido.
**Status:** concluído e validado no portal público.

## HUB-026 — textura azul no cabeçalho
**Código:** VIS-TOPO/HUB-28122026-2114-026.
**Data:** 28/12/2026, 21:14 (Brasília).
**Motivo:** substituir o fundo anterior pela textura enviada em tom azul.

- [x] Textura incorporada ao CSS, centralizada e sem distorção.
- [x] Logo transparente original, menu e notícias preservados.
- [x] Conteúdo de index.html conferido na main após o commit 6b02842d.

## HUB-027 — Brasil, Piauí e Teresina
**Código:** PUB-NOT/HUB-28122026-2122-027.
**Data:** 28/12/2026, 21:22 (Brasília).
**Motivo:** atualizar os destaques com informações de serviço, infraestrutura e economia.

- [x] Três textos próprios com links para as fontes e dados em negrito.
- [x] Três ilustrações geradas por IA identificadas nas matérias.
- [x] Acervo de 49 matérias, quatro enquetes e cabeçalho preservados.

## HUB-028 — resultados das loterias
**Código:** LOT/HUB-28122026-2128-028.
**Data:** 28/12/2026, 21:28 (Brasília).
**Motivo:** exibir quatro modalidades simultaneamente, com as dezenas em bolinhas, no painel de loterias.

- [x] Lotofácil 3865, Quina 7197 e Lotomania 3016 de 28/12/2026.
- [x] Mega-Sena 3099 de 15/12/2026, identificada pela data do último sorteio.
- [x] Edição estática com links das fontes nos concursos e acesso à Caixa.

## HUB-029 — Emprego em Teresina
**Código:** EMP/HUB-28122026-2134-029.
**Data:** 28/12/2026, 21:34 (Brasília).
**Motivo:** oferecer acesso direto aos anúncios de trabalho no Themos Vagas.

- [x] Seleção manual de oito anúncios de 28/12, com 16 postos em Teresina.
- [x] Cartões com data, hora, cargo, quantidade, área e cidade, em quatro colunas no desktop e uma no celular.
- [x] Links individuais para o site de origem e acesso pelo menu Emprego.
- [x] Notícias anteriores preservadas no acervo. Disponibilidade sujeita ao anunciante.

## HUB-031 — Concursos Públicos
**Código:** CONC-HUB-20261228-2152-031
**Data:** 28/12/2026, 21:52 (Brasília).
**Motivo:** facilitar o acesso às vagas e aos prazos de concursos.
- [x] Referência ao Portal O Concurseiro no cartão de Concursos Públicos.
- [x] Botão laranja com [link direto para os concursos](https://khassiooluver1988-droid.github.io/26-12-2026-PORTAL-O-CONCURSEIRO-/#concursos) em nova aba.
- [x] Oito anúncios do Themos Vagas preservados.

## HUB-032 — Arte do Portal O Concurseiro
**Código:** ARTE-HUB-20261228-2158-032
**Data:** 28/12/2026, 21:58 (Brasília).
**Motivo:** destacar o acesso aos concursos na seção Oportunidades e Conhecimento.
- [x] Logo original e foto ilustrativa gerada por IA.
- [x] Chamada “Qual é o seu próximo concurso?” e botão nas cores da marca.
- [x] Link para os concursos em toda a arte.
