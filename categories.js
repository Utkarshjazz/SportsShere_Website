// Simple category page data and rendering
// The page reads the category from the URL and shows related products.

const categoryData = {
  cricket: {
    title: 'Cricket Products',
    subtitle: 'Everything you need for cricket practice and matches.',
    products: [
      {
        name: 'Cricket Bat',
        price: '₹2,999',
        image: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=600',
        description: 'A strong wooden bat made for practice, casual matches, and clean shot control.'
      },
      {
        name: 'Cricket Ball',
        price: '₹799',
        image: 'https://images.unsplash.com/photo-1511886929837-354d6f799d43?w=600',
        description: 'Durable cricket ball with good grip and bounce for training sessions.'
      },
      {
        name: 'Batting Gloves',
        price: '₹1,199',
        image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600',
        description: 'Comfortable gloves that protect your hands while batting.'
      }
    ]
  },
  football: {
    title: 'Football Products',
    subtitle: 'Football gear for outdoor play, training, and weekend matches.',
    products: [
      {
        name: 'Football',
        price: '₹1,299',
        image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600',
        description: 'A good quality football for practice, passing, and kicking drills.'
      },
      {
        name: 'Football Shoes',
        price: '₹3,899',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
        description: 'Light shoes with strong grip to help you move fast on the field.'
      },
      {
        name: 'Goalkeeper Gloves',
        price: '₹1,499',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
        description: 'Soft padded gloves that help catch the ball safely.'
      }
    ]
  },
  gym: {
    title: 'Gym Products',
    subtitle: 'Simple gym items to support your workout and fitness routine.',
    products: [
      {
        name: 'Dumbbells Set',
        price: '₹4,999',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
        description: 'A handy dumbbell set for home workouts, strength training, and muscle building.'
      },
      {
        name: 'Skipping Rope',
        price: '₹499',
        image: 'https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?w=600',
        description: 'A light skipping rope for cardio, warm-up, and fitness practice.'
      },
      {
        name: 'Yoga Mat',
        price: '₹899',
        image: 'https://images.unsplash.com/photo-1506629905607-c1d7b3a0a3b5?w=600',
        description: 'Soft and comfortable mat for exercise, stretching, and yoga.'
      }
    ]
  },
  shoes: {
    title: 'Sports Shoes',
    subtitle: 'Comfortable shoes for running, training, and daily sports use.',
    products: [
      {
        name: 'Running Shoes',
        price: '₹3,499',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
        description: 'Light running shoes with good cushioning for daily exercise.'
      },
      {
        name: 'Training Shoes',
        price: '₹3,199',
        image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600',
        description: 'Flexible shoes made for gym sessions and indoor workouts.'
      },
      {
        name: 'Walking Shoes',
        price: '₹2,799',
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600',
        description: 'Easy walking shoes with a soft sole and everyday comfort.'
      }
    ]
  }
};

function getCategoryFromUrl(){
  const params = new URLSearchParams(window.location.search);
  return params.get('category') || 'cricket';
}

function renderCategoryPage(){
  const key = getCategoryFromUrl();
  const data = categoryData[key] || categoryData.cricket;

  document.getElementById('category-title').textContent = data.title;
  document.getElementById('category-subtitle').textContent = data.subtitle;

  const grid = document.getElementById('category-grid');
  grid.innerHTML = '';

  data.products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'category-product';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="category-product-content">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="category-product-price">${product.price}</div>
        <div class="category-product-actions">
          <button class="category-add-btn" data-name="${product.name}" data-price="${product.price.replace(/[^0-9]/g, '')}" data-image="${product.image}">Add to Cart</button>
          <button class="category-buy-btn" data-name="${product.name}" data-price="${product.price.replace(/[^0-9]/g, '')}" data-image="${product.image}">Buy Now</button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  document.querySelectorAll('.category-add-btn').forEach(button => {
    button.addEventListener('click', function(){
      addToCart({
        name: button.dataset.name,
        price: Number(button.dataset.price || 0),
        image: button.dataset.image || ''
      });
    });
  });

  document.querySelectorAll('.category-buy-btn').forEach(button => {
    button.addEventListener('click', function(){
      buyNow({
        name: button.dataset.name,
        price: Number(button.dataset.price || 0),
        image: button.dataset.image || ''
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', function(){
  renderCategoryPage();
  updateCartCount();
});
