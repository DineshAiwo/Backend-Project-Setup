var createError = require('http-errors')
var express = require('express')
var path = require('path')
var cookieParser = require('cookie-parser')
var bodyParser = require('body-parser')
var cors = require('cors')
var app = express()

//router

var userRouter = require('./routes/user');
var loginRouter = require('./routes/login');
var rolesRouter = require('./routes/roles')
var teamMemberRouter = require('./routes/teamMember')

app.use(
  bodyParser.urlencoded({
    parameterLimit: 100000,
    limit: "50mb",
    extended: true,
  })
);
app.use(
  bodyParser.json({
    limit: "50mb",
    parameterLimit: 100000,
  })
);

app.use(
  bodyParser.raw({
    limit: "50mb",
    inflate: true,
    parameterLimit: 100000,
  })
);


  app.set("views", path.join(__dirname, "views"));
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());


app.use('/user',userRouter)
app.use('/auth',loginRouter)
app.use('/roles',rolesRouter)
app.use('/teammember',teamMemberRouter)
app.use(function (req, res, next) {
    next(createError(404));
  });

  app.use(function (err, req, res, next) {
    // set locals, only providing error in development
    console.error("error", err.stack);
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};
  
    // render the error page
    res.status(err.status || 500);
    res.render("error");
  });
  module.exports = app;