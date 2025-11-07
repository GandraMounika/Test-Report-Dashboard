#!/bin/bash

echo "============================"
echo " Listing root directory"
echo "============================"
curl -s http://localhost:5000/api/list?path=/data
echo

echo "============================"
echo " Viewing a file"
echo "============================"
curl -s http://localhost:5000/api/file?path=/data/test_pipeline_results/job_12345/logs/integration_test.log
echo

echo "============================"
echo " Downloading a file"
echo "============================"
curl -O "http://localhost:5000/api/download?path=/data/test_pipeline_results/job_12345/logs/integration_test.log"
echo "Saved file → integration_test.log"
echo

echo "============================"
echo " Downloading a folder"
echo "============================"
curl -O "http://localhost:5000/api/download?path=/data/test_pipeline_results/job_12345"
echo "Saved archive → job_12345.zip"
echo

echo "Done ✅"
