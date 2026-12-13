# Trajectory Evaluation

Trajectory evaluation grades the path the agent took: which tools it called, in what order, with which arguments, and how many steps it needed. Two agents can reach the same correct answer, one efficiently and one by luck after many wrong calls. Trajectory evals catch inefficient, unsafe or fragile behavior that output-only checks miss.