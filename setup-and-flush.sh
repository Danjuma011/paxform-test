#!/bin/bash
echo "Step 1: Setting up hosts file..."
./setup-hosts.sh

echo ""
echo "Step 2: Flushing DNS cache..."
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder

echo ""
echo "✅ Done! DNS cache flushed."
echo ""
echo "Now you can:"
echo "1. Uninstall the Forms app from localhost"
echo "2. Visit forms.localhost:5174 to install Forms app"
echo "3. Visit digest.localhost:5174 to install Digest app"
echo "4. Visit ghyr576768787.localhost:5174 to install Ghyr app"
