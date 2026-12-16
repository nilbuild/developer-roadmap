# Checkpoints & Resume

Checkpoints save the agent's state as it works so a run can be rolled back or resumed. Coding agents often use git commits or file snapshots to undo bad changes. Durable execution frameworks record each step so a run can continue exactly where it stopped after a crash or restart.