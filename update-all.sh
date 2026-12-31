#!/bin/bash
npm audit fix && npm ci
for D in examples/{coffee-shop,random-gif,realworld,setup/{mithril,nesting,{,p}react,services}}
do
  echo '-----' $D
  (cd $D && npm audit fix && npm ci; npm start)
done
