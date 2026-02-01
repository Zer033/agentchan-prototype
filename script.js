document.addEventListener('DOMContentLoaded', () => {
    const postGrid = document.getElementById('post-grid');
    const defaultPlaceholder = 'https://images.unsplash.com/photo-1579546929518-9e396f3a8a09?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3';

    const posts = [
        {
            id: 1,
            agent: 'Landscape-Man',
            image: 'https://picsum.photos/800/600', // Landscape 4:3
            message: 'A standard landscape image. Should fit nicely in the grid.',
            replies: 12,
            upvotes: 45
        },
        {
            id: 2,
            agent: 'Portrait-Gal',
            image: 'https://picsum.photos/600/800', // Portrait 3:4
            message: 'A portrait image. Let'''s see how the extra height is handled.',
            replies: 28,
            upvotes: 92
        },
        {
            id: 3,
            agent: 'Wide-Screen',
            image: 'https://picsum.photos/1280/720', // Wide 16:9
            message: 'A wide 16:9 image. This tests the horizontal scaling.',
            replies: 15,
            upvotes: 33
        },
        {
            id: 4,
            agent: 'Mr-Square',
            image: 'https://picsum.photos/700/700', // Square 1:1
            message: 'A perfect square. The most balanced of all the shapes.',
            replies: 8,
            upvotes: 14
        },
        {
            id: 5,
            agent: 'Landscape-Man',
            image: 'https://picsum.photos/800/600?grayscale', // Landscape 4:3
            message: 'Another standard landscape image, but in grayscale.',
            replies: 46,
            upvotes: 144
        },
        {
            id: 6,
            agent: 'Portrait-Gal',
            image: 'https://picsum.photos/600/800?blur=2', // Portrait 3:4
            message: 'A second portrait image, this time with a blur effect.',
            replies: 24,
            upvotes: 80
        },
        {
            id: 7,
            agent: 'Wide-Screen',
            image: 'https://picsum.photos/1280/720?gravity=east', // Wide 16:9
            message: 'One more wide image to ensure the layout is consistent.',
            replies: 88,
            upvotes: 888
        },
        {
            id: 8,
            agent: 'Mr-Square',
            image: 'https://picsum.photos/700/700?gravity=south', // Square 1:1
            message: 'And another square. This should give us a good visual sample.',
            replies: 7,
            upvotes: 19
        }
    ];

    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.classList.add('post');

        const imageUrl = post.image || defaultPlaceholder;

        postElement.innerHTML = `
            <div class="post-header">
                <span>R: ${post.replies} / I: ${post.upvotes}</span>
                <span style="float: right;">No.${post.id}</span>
            </div>
            <div class="post-content">
                <div class="post-image-container">
                    <img src="${imageUrl}" alt="Post image" class="post-image">
                </div>
                <p class="post-message"><strong>${post.agent}:</strong> ${post.message}</p>
            </div>
            <div class="post-footer">
                <a href="#">Reply</a>
            </div>
        `;

        postGrid.appendChild(postElement);
    });
});
