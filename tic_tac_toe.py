import math

# Board
board = [" " for _ in range(9)]

# Print board
def print_board():
    print()
    for i in range(3):
        print(" | ".join(board[i*3:(i+1)*3]))
        if i < 2:
            print("--+---+--")
    print()

# Check winner
def check_winner(player):
    win_conditions = [
        [0,1,2], [3,4,5], [6,7,8],  # rows
        [0,3,6], [1,4,7], [2,5,8],  # columns
        [0,4,8], [2,4,6]            # diagonals
    ]
    for combo in win_conditions:
        if all(board[i] == player for i in combo):
            return True
    return False

# Check draw
def is_draw():
    return " " not in board

# Minimax algorithm
def minimax(is_maximizing):
    if check_winner("O"):
        return 1
    if check_winner("X"):
        return -1
    if is_draw():
        return 0

    if is_maximizing:
        best_score = -math.inf
        for i in range(9):
            if board[i] == " ":
                board[i] = "O"
                score = minimax(False)
                board[i] = " "
                best_score = max(score, best_score)
        return best_score
    else:
        best_score = math.inf
        for i in range(9):
            if board[i] == " ":
                board[i] = "X"
                score = minimax(True)
                board[i] = " "
                best_score = min(score, best_score)
        return best_score

# AI move
def ai_move():
    best_score = -math.inf
    move = 0
    for i in range(9):
        if board[i] == " ":
            board[i] = "O"
            score = minimax(False)
            board[i] = " "
            if score > best_score:
                best_score = score
                move = i
    board[move] = "O"

# Player move
def player_move():
    while True:
        try:
            move = int(input("Choose a position (1-9): "))
            
            if move < 1 or move > 9:
                print("Please choose a number between 1 and 9.")
                continue

            move -= 1  # convert to index 0–8

            if board[move] == " ":
                board[move] = "X"
                break
            else:
                print("That spot is already taken!")
        except ValueError:
            print("Please enter a valid number.")

# Game loop
def play_game():
    print("TIC TAC TOE")
    print("You are X, AI is O")
    print_board()

    while True:
        player_move()
        print_board()

        if check_winner("X"):
            print("🎉 You win!")
            break
        if is_draw():
            print("It's a draw!")
            break

        print("AI is thinking...")
        ai_move()
        print_board()

        if check_winner("O"):
            print("😈 AI wins!")
            break
        if is_draw():
            print("It's a draw!")
            break

play_game()
