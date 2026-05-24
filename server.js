const e=require('express'),a=e();const P=process.env.PORT||3000;
a.get('/',(q,s)=>s.send('harness-express ENV='+(process.env.VARITY_TEST_ENV||'unset')));
a.get('/env',(q,s)=>s.json({VARITY_TEST_ENV:process.env.VARITY_TEST_ENV||null}));
a.listen(P,()=>console.log('up on '+P));
