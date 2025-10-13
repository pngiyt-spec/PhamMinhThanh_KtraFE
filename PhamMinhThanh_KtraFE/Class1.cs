using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PhamMinhThanh_KtraFE
{
    public enum ProductSize
    {
        S,
        M,
        L
    }

    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public decimal BasePrice { get; set; }
    }

    public class CartItem
    {
        public Product Product { get; set; }
        public ProductSize Size { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice
        {
            get
            {
                return Product.BasePrice + GetSizeAdjustment(Size);
            }
        }
        public decimal TotalPrice
        {
            get
            {
                return UnitPrice * Quantity;
            }
        }

        private decimal GetSizeAdjustment(ProductSize size)
        {
            switch (size)
            {
                case ProductSize.M: return 2.00m;
                case ProductSize.L: return 4.00m;
                default: return 0.00m;
            }
        }
    }

    public class Cart
    {
        private List<CartItem> items = new List<CartItem>();

        public IReadOnlyList<CartItem> Items => items.AsReadOnly();

        public void AddItem(Product product, ProductSize size, int quantity)
        {
            var item = new CartItem
            {
                Product = product,
                Size = size,
                Quantity = quantity
            };
            items.Add(item);
        }

        public decimal GetTotal()
        {
            decimal total = 0;
            foreach (var item in items)
            {
                total += item.TotalPrice;
            }
            return total;
        }

        public void Clear()
        {
            items.Clear();
        }
    }
}