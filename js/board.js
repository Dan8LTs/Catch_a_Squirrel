class Board {
  constructor(elementId, size) {
    this.element = document.getElementById(elementId);
    this.size = size;
    this.onCellClick = null;
  }

  build() {
    this.element.style.setProperty('--board-size', this.size);
    this.element.replaceChildren();
  }

  render(state) {
    this.build();

    for (let row = 0; row < this.size; row += 1) {
      for (let col = 0; col < this.size; col += 1) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "cell";
        cell.dataset.row = row;
        cell.dataset.col = col;
        cell.setAttribute("role", "gridcell");

        if (state.availableMoves && state.availableMoves.some(move => move.row === row && move.col === col)) {
          cell.classList.add("available");
        }

        if (state.mushrooms?.has(`${row}-${col}`)) {
          cell.insertAdjacentHTML("beforeend", this.mushroomSprite());
        }

        const squirrelKey = state.squirrel ? `${state.squirrel.row}-${state.squirrel.col}` : "";
        const foxKey = state.fox ? `${state.fox.row}-${state.fox.col}` : "";
        const key = `${row}-${col}`;

        if (key === squirrelKey) {
          cell.insertAdjacentHTML("beforeend", this.characterSprite("squirrel"));
        }
        if (key === foxKey) {
          cell.insertAdjacentHTML("beforeend", this.characterSprite("fox"));
        }

        cell.addEventListener("click", () => {
          if (this.onCellClick) this.onCellClick(row, col);
        });
        this.element.appendChild(cell);
      }
    }
  }

  getAvailableMoves(position, blockedKeys = []) {
    const moves = [];
    const candidates = [
      { row: position.row - 1, col: position.col },
      { row: position.row + 1, col: position.col },
      { row: position.row, col: position.col - 1 },
      { row: position.row, col: position.col + 1 }
    ];

    candidates.forEach(candidate => {
      const inBounds = candidate.row >= 0 && candidate.row < this.size && candidate.col >= 0 && candidate.col < this.size;
      const isBlocked = blockedKeys.includes(`${candidate.row}-${candidate.col}`);
      if (inBounds && !isBlocked) {
        moves.push(candidate);
      }
    });
    return moves;
  }

  animateCharacter(row, col) {
    const cell = this.element.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (!cell) return;
    const character = cell.querySelector(".character");
    if (character) {
      character.classList.remove("character-moving");
      void character.offsetWidth;
      character.classList.add("character-moving");
    }
  }

  animateMushroom(row, col) {
    const cell = this.element.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (!cell) return;
    const mushroom = cell.querySelector(".mushroom");
    if (mushroom) mushroom.classList.add("mushroom-collected");
  }

  mushroomSprite() {
    return `<div class="mushroom"><svg viewBox="0 0 64 64" role="img" aria-label="Mushroom">
      <ellipse cx="32" cy="37" rx="12" ry="5" fill="#d6c28a" stroke="#5d4934" stroke-width="3"/>
      <path d="M27 39h10l3 16H24Z" fill="#f1ddad" stroke="#5d4934" stroke-width="3"/>
      <path d="M8 38c2-17 12-27 24-27s22 10 24 27H8Z" fill="#9a6b45" stroke="#5d4934" stroke-width="3"/>
      <path d="M15 30c8-5 26-5 34 0" fill="none" stroke="#bc9467" stroke-width="3" stroke-linecap="round"/>
      <circle cx="22" cy="23" r="2.5" fill="#d7bc82"/><circle cx="34" cy="18" r="2" fill="#d7bc82"/><circle cx="44" cy="25" r="2.5" fill="#d7bc82"/> 
    </svg></div>`;
  }

  characterSprite(type) {
    if (type === "fox") {
      return `<div class="character"><svg viewBox="0 0 64 64" role="img" aria-label="Fox">
        <path d="M12 22 17 5l14 12 14-12 5 17c5 11 1 29-18 29S7 33 12 22Z" fill="#b86a3d" stroke="#4b3a2c" stroke-width="3"/>
        <path d="m14 20 5-9 7 10ZM42 21l7-10 4 12Z" fill="#dda06b" stroke="#4b3a2c" stroke-width="2"/>
        <path d="M25 38c2 8 12 8 14 0l-7 4Z" fill="#f3dfb7"/>
        <circle cx="24" cy="31" r="2.5" fill="#26352e"/><circle cx="40" cy="31" r="2.5" fill="#26352e"/><path d="m29 38 3 3 3-3Z" fill="#26352e"/>
        <path d="M18 49c-8 3-9 8-2 10h31c7-2 5-7-2-10Z" fill="#f3dfb7"/>
      </svg></div>`;
    }
    return `<div class="character"><svg viewBox="0 0 64 64" role="img" aria-label="Squirrel">
      <path d="M42 8c15 1 20 17 13 29-4 7-13 10-20 7 11 8 13 17 5 18-12 1-20-9-17-21 2-10 9-16 19-33Z" fill="#d66f3f" stroke="#4a3528" stroke-width="2.5"/>
      <path d="M45 15c7 5 8 14 3 21M43 36c5 6 5 12 1 16M37 48c3 4 2 8-1 11" fill="none" stroke="#f1be82" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="31" cy="43" rx="11" ry="15" fill="#b95f35" stroke="#4a3528" stroke-width="2.5"/>
      <ellipse cx="31" cy="46" rx="6" ry="10" fill="#f2d2a4"/>
      <path d="M22 31c-3-10 3-18 12-18 9 0 16 8 13 17-2 9-11 14-20 11-4-1-6-5-5-10Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2.5"/>
      <path d="M24 16 20 7l10 8ZM38 15l6-9 1 12Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2"/>
      <ellipse cx="31" cy="27" rx="8" ry="7" fill="#e9c9a2"/>
      <circle cx="29" cy="24" r="2.8" fill="#26352e"/><circle cx="39" cy="24" r="2.8" fill="#26352e"/>
      <circle cx="30" cy="23" r=".8" fill="#fff"/><circle cx="40" cy="23" r=".8" fill="#fff"/>
      <ellipse cx="35" cy="31" rx="2.2" ry="1.5" fill="#4a3528"/>
      <path d="M34 32c-2 3-5 3-7 1M35 32c2 3 5 3 7 1" fill="none" stroke="#4a3528" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M40 36c8 1 12 5 11 9-1 4-6 6-11 4l-5-5Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2"/>
      <ellipse cx="48" cy="42" rx="6" ry="5" fill="#a4773d" stroke="#4a3528" stroke-width="2"/>
      <path d="M43 42c3-3 9-2 11 1M44 46c4 2 8 1 10-1" fill="none" stroke="#72532f" stroke-width="1.5"/>
      <path d="M23 53c-6 1-8 6-5 8h15c4-2 2-7-2-9ZM38 53c6 0 10 3 9 7H34c-3-2-1-6 4-7Z" fill="#c56a3b" stroke="#4a3528" stroke-width="2"/>
    </svg></div>`;
  }
}
