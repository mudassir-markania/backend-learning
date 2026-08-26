require('dotenv').config()
const express = require('express');
const app = express()
const port = process.env.PORT || 4000
const githubdata = {
  "login": "octocat",
  "id": 5832347,
  "node_id": "MDQ6VXNlcjU4MzIzNDc=",
  "avatar_url": "https://githubusercontent.com",
  "html_url": "https://github.com",
  "type": "User",
  "site_admin": false,
  "name": "The Octocat",
  "company": "@github",
  "blog": "https://github.blog",
  "location": "San Francisco",
  "email": null,
  "hireable": null,
  "bio": "Testing repositories since 2011.",
  "twitter_username": null,
  "public_repos": 8,
  "public_gists": 8,
  "followers": 3825,
  "following": 9,
  "created_at": "2011-01-25T18:44:36Z",
  "updated_at": "2026-08-20T11:20:55Z"
}


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send("This is twitter")
})

app.get('/login', (req, res) => {
    res.send("<h1>Please Login at Our first deployment</h1>")
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Subscribe to our youtube channel</h2>")
})

app.get('/github', (req, res) => {
    res.json(githubdata)
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})