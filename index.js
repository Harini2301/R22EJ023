    async function shortenUrl() {
      const longUrl = document.getElementById('longUrl').value;
      if (!longUrl) {
        alert("Please enter a URL.");
        return;
      }

      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ longUrl })
      });

      const data = await response.json();
      if (response.ok) {
        document.getElementById('result').innerHTML =
          `Short URL: <a href="${data.shortUrl}" target="_blank">${data.shortUrl}</a>`;
      } else {
        document.getElementById('result').textContent = `Error: ${data.error}`;
      }
    }