<script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs"></script>
<script>
async function runModel() {
    const model = await tf.loadLayersModel('https://storage.googleapis.com/tfjs-models/savedmodel/mobilenet_v1/model.json');
    console.log('Model loaded successfully!');
}
runModel();
</script>
