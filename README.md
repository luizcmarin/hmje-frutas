# 과일 (Frutas)

브라질 과일을 떨어뜨려 합치는 작은 게임입니다. 화면부터 물리까지 전부 훈민정음(HMJE)으로 썼습니다.

**한국어** · [English](#english) · [Português](#português)

<img src="docs/playing.png" width="360" alt="게임 화면"> <img src="docs/game-over.png" width="360" alt="판이 끝난 화면">

개인이 만든 비공식 프로젝트이며 Semtle Inc.와 관계가 없습니다. 컴파일러, 표준 라이브러리, IDE의 코드는 들어 있지 않습니다.

## 놀이 방법

- 위에서 과일을 하나씩 떨어뜨립니다. **같은 과일 둘이 닿으면 다음 과일 하나가 됩니다.**
- 순서: 자부치카바 → 아세롤라 → 라임 → 패션프루트 → 오렌지 → 구아바 → 용과 → 코코넛 → 멜론 → 수박.
- 합칠 때마다 1, 3, 6, 10…점을 얻고, 수박 둘을 합치면 사라지면서 100점을 얻습니다.
- 멈춘 과일이 위쪽 선 위에 1.6초 동안 머물면 판이 끝납니다.

자부치카바는 나무줄기에 포도처럼 열리는 검보라색 열매이고, 아세롤라는 체리를 닮은 작고 빨간 열매입니다.

| 조작 | |
| --- | --- |
| ← → | 손을 옮깁니다 |
| 스페이스 | 과일을 놓습니다 |
| 마우스 | 상자 안에서 누른 채 끌면 손이 따라오고, 떼면 놓습니다 |
| 새 판 | 처음부터 다시 시작합니다 |

소리는 없습니다. 최고 점수는 앱을 닫을 때까지만 기억합니다.

## 빌드

Windows 11 x64(화면 배율 125%), HMJE 1.0.0-beta.3, LLVM 22에서 빌드하고 실행했습니다. macOS에서는 아직 시험하지 않았습니다.

```powershell
.\build-windows.ps1
```

`dist`에 `Frutas.exe`와 `Frutas.assets` 폴더가 생깁니다. 둘을 같은 폴더에 두고 실행합니다.

## 코드

| 경로 | |
| --- | --- |
| `Sources/Frutas/regras.hmje` | 규칙과 물리. 화면 없이 계산만 합니다 |
| `Sources/Frutas/main.hmje` | 화면, 키보드, 마우스 |
| `assets/frutas` | 과일 그림 열 장 |
| `tools/draw-fruits.ts` | 과일 그림을 그린 도구([Bun](https://bun.sh)과 Chrome). 그림을 바꿀 때만 필요합니다 |

- **물리:** 5밀리초 고정 걸음입니다. 겹친 과일을 위치로 밀어내는 일을 걸음마다 여섯 번 되풀이하고, 속도는 움직인 거리에서
  다시 구합니다. 마찰이 미끄러짐을 잡아 과일이 구릅니다. 상자가 조용해지면 계산과 다시 그리기를 모두 멈춥니다.
- **자리와 회전:** HMJE의 공통 속성은 오프셋 다음에 회전이 적용됩니다. 그래서 바깥 `겹침배치`가 자리를 잡고 안쪽
  `이미지`가 제자리에서 돕니다.
- **그림:** PNG를 실행 파일에 넣고, 시작할 때 이미지 자산으로 등록합니다. 크기는 화면에 놓이는 크기의 두 배라서 화면
  배율 125%나 150%에서도 늘어나지 않습니다.

## 라이선스

[MIT](LICENSE). 과일 그림도 새로 그린 것으로, 같은 라이선스입니다.
빌드한 앱에 들어가는 HMJE 런타임은 HMJE의 LICENSE-RUNTIME을 따릅니다. Built with HMJE.

규칙과 그림은 제가 만든 웹 게임 모음 [Kobi Jogos](https://jogos.luizcmarin.com.br)의 Pomar에서 옮겼습니다.
코드와 문서는 AI의 도움을 받아 만들었습니다.

---

## English

A small game of dropping and merging Brazilian fruits, written entirely in HMJE (훈민정음), from the window to the physics.
*Frutas* is Portuguese for fruits.

This is an unofficial personal project, not affiliated with Semtle Inc. It contains no code from the compiler, the
standard library or the IDE.

**How to play.** Drop the fruits one at a time. Two equal fruits that touch become the next one: jabuticaba, acerola, lime,
passion fruit, orange, guava, dragon fruit, coconut, melon, watermelon. Each merge is worth more than the last (1, 3, 6, 10…), and
two watermelons vanish for 100 points. The round ends when a fruit stays above the line for 1.6 seconds.

**Controls.** ← → move, space drops; or drag with the mouse and release. The yellow button (새 판) starts a new round. There is
no sound, and the best score lasts until the window is closed. The game's text is in Korean.

**Build.** Run `build-windows.ps1`. Built and played on Windows 11 x64 at 125% display scale with HMJE 1.0.0-beta.3 and LLVM 22;
not yet tested on macOS. Keep `Frutas.exe` and the `Frutas.assets` folder together.

**How it works**

- `regras.hmje` has the rules and the physics, with no drawing. The world moves in fixed 5 ms steps; overlapping fruits are pushed
  apart six times per step, and speed is recomputed from the distance moved. Friction turns sliding into rolling. When the box
  settles, both the computation and the redrawing stop.
- `main.hmje` has the window. In HMJE the common properties apply the offset before the rotation, so an outer `겹침배치` places each
  fruit and the `이미지` inside it turns in place.
- The PNGs are embedded in the executable, at twice the size they take on screen, so a display scale of 125% or 150% never
  enlarges them.

**License.** [MIT](LICENSE), including the fruits, which were drawn from scratch. The HMJE runtime inside a built app is under
HMJE's LICENSE-RUNTIME. Rules and drawings come from the Pomar of [Kobi Jogos](https://jogos.luizcmarin.com.br), my collection of
web games. The code and documentation were made with the help of AI.

---

## Português

Um jogo pequeno de soltar e juntar frutas do Brasil, escrito inteiro em HMJE (훈민정음), da janela à física.

É um projeto pessoal e não oficial, sem vínculo com a Semtle Inc., e não traz código do compilador, da biblioteca padrão nem da IDE.

- **Como se joga:** solte as frutas, uma de cada vez. Duas iguais que se encostam viram a próxima: jabuticaba, acerola, limão,
  maracujá, laranja, goiaba, pitaia, coco, melão e melancia. Cada junção vale mais que a anterior (1, 3, 6, 10…), e duas melancias
  somem e valem 100 pontos. A partida acaba quando uma fruta fica 1,6 segundo acima da linha.
- **Controles:** ← → movem e o espaço solta; ou arraste com o mouse e solte. O botão amarelo (새 판) começa outra partida. Não tem
  som, e o recorde dura até fechar a janela. O texto do jogo é em coreano.
- **Compilar:** `build-windows.ps1`. Compilado e jogado no Windows 11 x64, com a tela em 125%, a HMJE 1.0.0-beta.3 e o LLVM 22. No
  macOS, ainda não. O `Frutas.exe` e a pasta `Frutas.assets` andam juntos.
- **Por dentro:** o `regras.hmje` tem as regras e a física, em passos fixos de 5 ms, sem desenhar nada; o `main.hmje` tem a janela. Na
  HMJE o deslocamento vem antes do giro, então um elemento de fora põe a fruta no lugar e a imagem de dentro gira.
- **Licença:** [MIT](LICENSE), inclusive as frutas, desenhadas do zero. As regras e os desenhos vêm do Pomar do
  [Kobi Jogos](https://jogos.luizcmarin.com.br), a minha coleção de jogos para a web. Código e textos feitos com a ajuda de IA.
