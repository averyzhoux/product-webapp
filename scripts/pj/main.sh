
S="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"


bash $S/cpfile.sh

DBID="$(pnpx tsx $S/echoid.ts)"

bash $S/../db/init.sh $DBID
