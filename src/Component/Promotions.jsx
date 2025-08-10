import React from 'react';

// Dummy product data
const products = [
    { id: 1, name: 'Hurdle Race', logoUrl: 'https://nwscdn.com/media/catalog/product/cache/h900xw900/h/u/hurdleseniorsetof5.jpg', price: 50 },
    { id: 2, name: 'Swimming', logoUrl: 'https://www.jiomart.com/images/product/original/rvqpg32ohg/skull-sports-industries-assorted-swimming-kit-swim-goggles-and-caps-combo-set-product-images-orvqpg32ohg-p599790592-0-202303241438.jpg?im=Resize=(420,420)', price: 60 },
    { id: 3, name: 'Sprinting', logoUrl: 'https://m.media-amazon.com/images/I/71ED1k5ZW+L.jpg', price: 55 },
    { id: 4, name: 'High Jump', logoUrl: 'https://m.media-amazon.com/images/I/71AfIEn-4uL._UF894,1000_QL80_.jpg', price: 45 },
    { id: 5, name: 'Long Jump', logoUrl: 'https://pimage.sport-thieme.com/?file=316-8309-2&format=jpg&fillscale=500%2C500%2Ctransparent&quality=85', price: 65 },
    { id: 6, name: 'Cycling', logoUrl: 'https://img.drz.lazcdn.com/static/bd/p/8e8f03f048448aab1063def3c807ca97.jpg_720x720q80.jpg', price: 70 },
    { id: 7, name: 'Shot Put', logoUrl: 'https://m.media-amazon.com/images/I/81wE8zbDjlL._UF350,350_QL80_.jpg', price: 40 },
    { id: 8, name: 'Javelin Throw', logoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsVGqNFsAGYP7Qbn4Rf3N72F8eRyGHcPYEnA&s', price: 50 },
    { id: 9, name: 'Discus Throw', logoUrl: 'https://m.media-amazon.com/images/I/71PX55m66ML._UF350,350_QL80_.jpg', price: 55 },
    { id: 10, name: 'Marathon', logoUrl: 'https://1.imimg.com/data1/7/S/MY-406582/5050-500x500.jpg', price: 90 },
    { id: 11, name: 'Relay Race', logoUrl: 'https://s7.orientaltrading.com/is/image/OrientalTrading/PDP_VIEWER_IMAGE_MOBILE$&$NOWA/backyard-relay-race-games-kit-72-pc-~14113655-a01', price: 80 },
    { id: 12, name: 'Pole Vault', logoUrl: 'https://nordicsport.com/cdn/shop/products/13938_1245x700.jpg?v=1603913980', price: 60 },
];

const Promotions = () => {
    return (
        <div>
            <section className="py-10 bg-gradient-to-r rounded-2xl from-blue-500 to-indigo-700 text-white">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-4">Exclusive Offer for Athletes!</h2>
                    <p className="mb-6 text-lg">
                        Get <span className="font-semibold">50% off</span> on your first booking for events like Hurdle Race, Swimming, Sprinting, High Jump, and Long Jump.
                    </p>
                    <button className="bg-white text-blue-700 px-6 py-2 rounded font-bold hover:bg-gray-100 transition duration-200">
                        Claim Your Discount Now
                    </button>
                </div>
            </section>

            {/* Products Grid Section */}
            <section className="py-3 bg-white">
                <div className="container w-full mx-auto text-center">
                    <h2 className="text-3xl font-bold text-blue-500 mb-6">Our Featured Products</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {products.map((product) => (
                            <div key={product.id} className="card bg-gray-100 p-4 rounded-lg shadow-md">
                                <img
                                    src={product.logoUrl}
                                    alt={product.name}
                                    className="w-full h-32 object-contain mx-auto mb-4"
                                />
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
                                <p className="text-gray-600 line-through">${product.price}</p>
                                <p className="text-lg font-bold text-indigo-700">${(product.price / 2).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Promotions;
