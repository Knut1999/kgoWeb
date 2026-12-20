const WINNING_LINES = [
  [1, 2, 3], [4, 5, 6], [7, 8, 9],
  [1, 4, 7], [2, 5, 8], [3, 6, 9],
  [1, 5, 9], [3, 5, 7]
]

function hasWon(cells) {
  return WINNING_LINES.some((line) => line.every((cell) => cells.includes(cell)))
}

function moveKey(move) {
  return move[1] + 9 * (move[0] - 1)
}

function boardStatus(boardNumber, xKeys, oKeys, occupiedKeys) {
  const xCells = xKeys
    .filter((key) => Math.floor((key - 1) / 9) + 1 === boardNumber)
    .map((key) => ((key - 1) % 9) + 1)
  const oCells = oKeys
    .filter((key) => Math.floor((key - 1) / 9) + 1 === boardNumber)
    .map((key) => ((key - 1) % 9) + 1)

  if (hasWon(xCells)) return 'x'
  if (hasWon(oCells)) return 'o'

  const occupiedCount = occupiedKeys.filter((key) =>
    Math.floor((key - 1) / 9) + 1 === boardNumber
  ).length

  return occupiedCount === 9 ? 'draw' : 'open'
}

function getAvailableMoves(xKeys, oKeys, occupiedKeys, nextBoard) {
  const forcedBoardIsOpen = nextBoard !== null
    && boardStatus(nextBoard, xKeys, oKeys, occupiedKeys) === 'open'

  const boards = forcedBoardIsOpen
    ? [nextBoard]
    : [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((boardNumber) =>
        boardStatus(boardNumber, xKeys, oKeys, occupiedKeys) === 'open'
      )

  const moves = []

  boards.forEach((boardNumber) => {
    for (let cellNumber = 1; cellNumber <= 9; cellNumber++) {
      const key = cellNumber + 9 * (boardNumber - 1)
      if (!occupiedKeys.includes(key)) {
        moves.push({ boardNumber, cellNumber })
      }
    }
  })

  return moves
}

function evaluatePosition(xKeys, oKeys, occupiedKeys) {
  let score = 0
  const wonByX = []
  const wonByO = []

  for (let boardNumber = 1; boardNumber <= 9; boardNumber++) {
    const status = boardStatus(boardNumber, xKeys, oKeys, occupiedKeys)
    if (status === 'x') wonByX.push(boardNumber)
    if (status === 'o') wonByO.push(boardNumber)
  }

  if (hasWon(wonByO)) return 100000
  if (hasWon(wonByX)) return -100000

  WINNING_LINES.forEach((line) => {
    const xCount = line.filter((boardNumber) => wonByX.includes(boardNumber)).length
    const oCount = line.filter((boardNumber) => wonByO.includes(boardNumber)).length
    if (xCount && oCount) return
    if (oCount) score += oCount === 2 ? 3500 : 1200
    if (xCount) score -= xCount === 2 ? 3500 : 1200
  })

  for (let boardNumber = 1; boardNumber <= 9; boardNumber++) {
    if (wonByO.includes(boardNumber)) score += 900
    if (wonByX.includes(boardNumber)) score -= 900
    if (!hasWon(wonByO) && !hasWon(wonByX)
      && boardStatus(boardNumber, xKeys, oKeys, occupiedKeys) !== 'open') continue

    const status = boardStatus(boardNumber, xKeys, oKeys, occupiedKeys)
    if (status !== 'open') continue

    const xCells = xKeys
      .filter((key) => Math.floor((key - 1) / 9) + 1 === boardNumber)
      .map((key) => ((key - 1) % 9) + 1)
    const oCells = oKeys
      .filter((key) => Math.floor((key - 1) / 9) + 1 === boardNumber)
      .map((key) => ((key - 1) % 9) + 1)

    WINNING_LINES.forEach((line) => {
      const xCount = line.filter((cell) => xCells.includes(cell)).length
      const oCount = line.filter((cell) => oCells.includes(cell)).length
      if (xCount && oCount) return
      if (oCount) score += oCount === 2 ? 180 : 35
      if (xCount) score -= xCount === 2 ? 220 : 45
    })

    if (oCells.includes(5)) score += 40
    if (xCells.includes(5)) score -= 45
    ;[1, 3, 7, 9].forEach((corner) => {
      if (oCells.includes(corner)) score += 10
      if (xCells.includes(corner)) score -= 12
    })
  }

  return score
}

export function getRandomMove({ xMoves, oMoves, nextBoard }) {
  const xKeys = xMoves.map(moveKey)
  const oKeys = oMoves.map(moveKey)
  const occupiedKeys = [...xKeys, ...oKeys]
  const moves = getAvailableMoves(xKeys, oKeys, occupiedKeys, nextBoard)
  return moves.length ? moves[Math.floor(Math.random() * moves.length)] : null
}

export function findBestMove({ xMoves, oMoves, nextBoard, difficulty = 'medium' }) {
  const xKeys = xMoves.map(moveKey)
  const oKeys = oMoves.map(moveKey)
  const occupiedKeys = [...xKeys, ...oKeys]
  const forcedBoard = nextBoard
    && boardStatus(nextBoard, xKeys, oKeys, occupiedKeys) === 'open'
    ? nextBoard
    : null

  const availableMoves = getAvailableMoves(xKeys, oKeys, occupiedKeys, forcedBoard)
  if (!availableMoves.length) return null

  const depth = difficulty === 'hard' ? 5 : 3
  const nodeLimit = difficulty === 'hard' ? 26000 : 8000
  const cache = new Map()
  let nodesVisited = 0

  function applyMove(move, player, xState, oState, occupiedState) {
    const key = moveKey([move.boardNumber, move.cellNumber])
    const nextX = player === 'x' ? [...xState, key] : [...xState]
    const nextO = player === 'o' ? [...oState, key] : [...oState]
    const nextOccupied = [...occupiedState, key]
    const status = boardStatus(move.boardNumber, nextX, nextO, nextOccupied)

    return {
      xState: nextX,
      oState: nextO,
      occupiedState: nextOccupied,
      nextBoard: status === 'open' ? move.cellNumber : null
    }
  }

  function minimax(currentDepth, maximizing, xState, oState, occupiedState, forcedBoard, alpha, beta) {
    nodesVisited++
    if (nodesVisited >= nodeLimit) {
      return evaluatePosition(xState, oState, occupiedState)
    }

    const wonByX = []
    const wonByO = []

    for (let boardNumber = 1; boardNumber <= 9; boardNumber++) {
      const status = boardStatus(boardNumber, xState, oState, occupiedState)
      if (status === 'x') wonByX.push(boardNumber)
      if (status === 'o') wonByO.push(boardNumber)
    }

    if (hasWon(wonByO)) return 100000 + currentDepth * 100
    if (hasWon(wonByX)) return -100000 - currentDepth * 100
    if (currentDepth === 0) return evaluatePosition(xState, oState, occupiedState)

    const moves = getAvailableMoves(xState, oState, occupiedState, forcedBoard)
    if (!moves.length) return evaluatePosition(xState, oState, occupiedState)

    const cacheKey = `${xState.join(',')}|${oState.join(',')}|${forcedBoard ?? 0}|${currentDepth}|${maximizing}`
    if (cache.has(cacheKey)) return cache.get(cacheKey)

    moves.sort((first, second) => {
      const firstCenter = first.boardNumber === 5 ? 20 : [1, 3, 7, 9].includes(first.boardNumber) ? 10 : 0
      const secondCenter = second.boardNumber === 5 ? 20 : [1, 3, 7, 9].includes(second.boardNumber) ? 10 : 0
      const firstCell = first.cellNumber === 5 ? 20 : [1, 3, 7, 9].includes(first.cellNumber) ? 10 : 0
      const secondCell = second.cellNumber === 5 ? 20 : [1, 3, 7, 9].includes(second.cellNumber) ? 10 : 0
      return (secondCenter + secondCell) - (firstCenter + firstCell)
    })

    let best = maximizing ? -Infinity : Infinity

    for (const move of moves) {
      const next = applyMove(move, maximizing ? 'o' : 'x', xState, oState, occupiedState)
      const value = minimax(
        currentDepth - 1,
        !maximizing,
        next.xState,
        next.oState,
        next.occupiedState,
        next.nextBoard,
        alpha,
        beta
      )

      if (maximizing) {
        best = Math.max(best, value)
        alpha = Math.max(alpha, best)
      } else {
        best = Math.min(best, value)
        beta = Math.min(beta, best)
      }

      if (beta <= alpha) break
    }

    cache.set(cacheKey, best)
    return best
  }

  let bestMove = availableMoves[0]
  let bestScore = -Infinity

  availableMoves.forEach((move) => {
    const next = applyMove(move, 'o', xKeys, oKeys, occupiedKeys)
    const score = minimax(depth - 1, false, next.xState, next.oState, next.occupiedState, next.nextBoard, -Infinity, Infinity)

    if (score > bestScore) {
      bestScore = score
      bestMove = move
    }
  })

  return bestMove
}
