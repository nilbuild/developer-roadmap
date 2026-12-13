# Model Routing

Model routing sends each request or step to the most suitable model. Simple tasks can go to small, cheap models and hard ones to larger reasoning models, such as a strong model for planning and a cheaper one for workers. Routing can also pick a backup model when the main one is down.