DIR="$(cd "$(dirname "$0")" && pwd)"
. "$DIR/tips.sh"

cf d1 raw $DB --sql="$(cat db/reset.sql)" $LOCAL
echo run: cf d1 raw $DB '--sql="$(cat db/reset.sql)"' $LOCAL
