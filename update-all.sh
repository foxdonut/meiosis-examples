#!/bin/bash
npm audit fix && npm ci
for D in examples/{random-gif,realworld,setup/{mithril,nesting,preact-nesting-services,react,services}}
do
  echo '-----' $D
  (cd $D && npm audit fix && npm ci; npm start)
done
