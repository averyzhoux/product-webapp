S="template/cloudflare.worker.ts"
T="cloudflare.worker.ts"

if [ -f "$T" ]; then
    echo "模板已存在，跳过创建"
else
    echo "模板不存在，正在创建..."
    cp "$S" "$T"
fi
