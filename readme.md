1. install jwt

2. add require cookie perser() || const cookieParser = require('cookie-parser')

3. genarate a token code with node

4. jwt.sign(tokenName, secret, {expiresIn:'5d'})

        *Backend Site*
4. Use a midddle ware || app.use(cors({
  origin:['http://localhost:5173/'],
  credentials: true
})) 

        *FrontEnd Site*
5. 