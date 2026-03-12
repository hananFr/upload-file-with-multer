export default function CsvForm() {

    async function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget as HTMLFormElement)
        
        const res = await fetch('http://localhost:3002/api/upload-csv', {
            method: "POST",
            body: formData
        })
        const reports = await res.json();
        console.log(reports);
    }
    return <>
        <form onSubmit={handleSubmit}>
            <input name="csv" id="file" type="file" />
            <button>Send</button>
        </form>
    </>
}