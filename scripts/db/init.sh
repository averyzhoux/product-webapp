DIR="$(cd "$(dirname "$0")" && pwd)"
. "$DIR/tips.sh"

cf d1 raw $DB --sql="$(cat db/schema.sql)" $LOCAL
cf d1 raw $DB --sql="$(cat db/seeds/1.sql)" $LOCAL

echo run: cf d1 raw $DB '--sql="$(cat db/schema.sql)"' $LOCAL
echo run: cf d1 raw $DB '--sql="$(cat db/seeds/1.sql)"' $LOCAL
