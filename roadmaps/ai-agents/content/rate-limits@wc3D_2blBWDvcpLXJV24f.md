# Rate Limits

Model providers limit how many requests and tokens you can use per minute or per day. Agents hit these limits fast because one task can make many calls. Handle them with queues, retries that wait before trying again, spreading load across models or providers, and requesting higher limits for production.