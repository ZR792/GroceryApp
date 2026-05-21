import React, { useContext, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  Image, ScrollView, Dimensions, StatusBar, Platform, Animated
} from 'react-native';
import { useRouter } from 'expo-router';
import { CartContext } from '../../../context/CartContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const freeDeliveryThreshold = 1000;

const SUGGESTED = [
  { id: 's1', name: "Kellogg's Corn Flakes", price: 650, img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=200' },
  { id: 's2', name: 'Olpers Full Cream Milk', price: 165, img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200' },
  { id: 's3', name: 'Magnum Classic Bar', price: 350, img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200' },
  { id: 's4', name: 'Cadbury Dairy Milk', price: 650, img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200' },
];

// ── ORDER SUCCESS SCREEN ──────────────────────────────────────────────────
function OrderSuccessScreen({ total, onContinue }) {
  return (
    <View style={styles.successContainer}>
      <View style={styles.successCard}>
        <View style={styles.successIconRing}>
          <MaterialCommunityIcons name="check-bold" size={48} color="#FFF" />
        </View>
        <Text style={styles.successTitle}>Order Placed! 🎉</Text>
        <Text style={styles.successSubtitle}>Thank you for shopping with Groshop!</Text>

        <View style={styles.orderSummaryBox}>
          <View style={styles.orderRow}>
            <Text style={styles.orderRowLabel}>Order Total</Text>
            <Text style={styles.orderRowValue}>Rs {total}</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderRowLabel}>Delivery</Text>
            <Text style={[styles.orderRowValue, { color: '#2ECC71' }]}>FREE</Text>
          </View>
          <View style={[styles.orderRow, styles.orderRowLast]}>
            <Text style={styles.orderRowLabel}>Estimated Delivery</Text>
            <Text style={styles.orderRowValue}>25–35 min</Text>
          </View>
        </View>

        <View style={styles.trackingBox}>
          <MaterialCommunityIcons name="truck-delivery-outline" size={22} color="#FFCE00" />
          <Text style={styles.trackingText}>Your order is being prepared and will be on its way shortly!</Text>
        </View>

        <TouchableOpacity style={styles.continueBtn} onPress={onContinue} activeOpacity={0.9}>
          <MaterialCommunityIcons name="home-outline" size={20} color="#000" />
          <Text style={styles.continueBtnText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── CHECKOUT SCREEN ───────────────────────────────────────────────────────
function CheckoutScreen({ cartItems, total, onBack, onConfirm }) {
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const deliveryFee = total >= freeDeliveryThreshold ? 0 : 99;
  const grandTotal = total + deliveryFee;

  const PAYMENT_METHODS = [
    { id: 'cod', label: 'Cash on Delivery', icon: 'cash' },
    { id: 'jazzcash', label: 'JazzCash', icon: 'cellphone' },
    { id: 'easypaisa', label: 'Easypaisa', icon: 'cellphone-wireless' },
    { id: 'card', label: 'Credit / Debit Card', icon: 'credit-card-outline' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
      <View style={styles.premiumHeader}>
        <TouchableOpacity onPress={onBack} style={styles.iconActionBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitleText}>Checkout</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainScrollBody}>

        {/* Delivery Address */}
        <Text style={styles.sectionHeadingTitle}>Delivery Address</Text>
        <TouchableOpacity style={styles.addressCard} activeOpacity={0.8}>
          <View style={styles.addressIconWrap}>
            <MaterialCommunityIcons name="map-marker" size={22} color="#FFCE00" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.addressName}>Home</Text>
            <Text style={styles.addressText}>Ilyas Manzil, Floor 01, Clifton, Karachi</Text>
          </View>
          <MaterialCommunityIcons name="pencil-outline" size={18} color="#999" />
        </TouchableOpacity>

        {/* Order Items Summary */}
        <Text style={styles.sectionHeadingTitle}>Order Summary ({cartItems.length} items)</Text>
        <View style={styles.orderItemsCard}>
          {cartItems.map((item, idx) => (
            <View key={item.id} style={[styles.checkoutItemRow, idx < cartItems.length - 1 && { borderBottomWidth: 1, borderColor: '#F2F3F4' }]}>
              <Image source={{ uri: item.img }} style={styles.checkoutItemImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.checkoutItemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.checkoutItemQty}>Qty: {item.qty}</Text>
              </View>
              <Text style={styles.checkoutItemPrice}>Rs {item.price * item.qty}</Text>
            </View>
          ))}
        </View>

        {/* Payment Method */}
        <Text style={styles.sectionHeadingTitle}>Payment Method</Text>
        <View style={styles.paymentCard}>
          {PAYMENT_METHODS.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[styles.paymentRow, selectedPayment === method.id && styles.paymentRowSelected]}
              onPress={() => setSelectedPayment(method.id)}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name={method.icon} size={22} color={selectedPayment === method.id ? '#000' : '#888'} />
              <Text style={[styles.paymentLabel, selectedPayment === method.id && { color: '#000', fontWeight: '900' }]}>{method.label}</Text>
              <View style={[styles.radioOuter, selectedPayment === method.id && styles.radioOuterActive]}>
                {selectedPayment === method.id && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Price Breakdown */}
        <Text style={styles.sectionHeadingTitle}>Price Details</Text>
        <View style={styles.priceCard}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Subtotal</Text>
            <Text style={styles.priceValue}>Rs {total}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery Fee</Text>
            <Text style={[styles.priceValue, deliveryFee === 0 && { color: '#2ECC71' }]}>
              {deliveryFee === 0 ? 'FREE' : `Rs ${deliveryFee}`}
            </Text>
          </View>
          <View style={[styles.priceRow, styles.priceTotalRow]}>
            <Text style={styles.priceTotalLabel}>Total</Text>
            <Text style={styles.priceTotalValue}>Rs {grandTotal}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={styles.checkoutFooterWrapperPanel}>
        <TouchableOpacity style={styles.proceedCheckoutMainBtn} onPress={onConfirm} activeOpacity={0.9}>
          <Text style={styles.proceedCheckoutLabelTitle}>Place Order</Text>
          <Text style={styles.checkoutTotalSumText}>Rs {grandTotal}</Text>
        </TouchableOpacity>
        <Text style={styles.termsAndConditionsTextBlock}>
          By placing order you agree to our Terms & Conditions
        </Text>
      </View>
    </View>
  );
}

// ── MAIN CART SCREEN ──────────────────────────────────────────────────────
export default function CartScreen() {
  const router = useRouter();
  const { cart, updateQuantity, clearCart } = useContext(CartContext);
  const cartItems = Object.values(cart);
  const [screen, setScreen] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [orderTotal, setOrderTotal] = useState(0);

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const remainingForFreeDelivery = freeDeliveryThreshold - totalPrice;

  const handlePlaceOrder = () => {
    const cartItemsList = Object.values(cart);
    const savings = cartItemsList.reduce((sum, item) => {
      const orig = item.originalPrice || item.price;
      return sum + ((orig - item.price) * item.qty);
    }, 0);
    setOrderTotal(totalPrice);
    clearCart(totalPrice, savings);
    setScreen('success');
  };

  if (screen === 'success') {
    return <OrderSuccessScreen total={orderTotal} onContinue={() => { setScreen('cart'); router.replace('/(tabs)'); }} />;
  }

  if (screen === 'checkout') {
    return <CheckoutScreen cartItems={cartItems} total={totalPrice} onBack={() => setScreen('cart')} onConfirm={handlePlaceOrder} />;
  }

  const renderCartItem = ({ item }) => (
    <View style={styles.cartItemCard}>
      <Image source={{ uri: item.img }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.itemPrice}>Rs {item.price}</Text>
      </View>
      <View style={styles.cartActionsBlock}>
        <TouchableOpacity style={styles.deleteIconBtn} onPress={() => updateQuantity(item, -item.qty)}>
          <MaterialCommunityIcons name="delete-outline" size={20} color="#E74C3C" />
        </TouchableOpacity>
        <View style={styles.expandedQuantityCounterCapsule}>
          <TouchableOpacity style={styles.counterMathActionBtn} onPress={() => updateQuantity(item, -1)}>
            <MaterialCommunityIcons name="minus" size={16} color="#000" />
          </TouchableOpacity>
          <Text style={styles.counterValueDisplayNumber}>{item.qty}</Text>
          <TouchableOpacity style={styles.counterMathActionBtn} onPress={() => updateQuantity(item, 1)}>
            <MaterialCommunityIcons name="plus" size={16} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderSuggestion = ({ item }) => (
    <View style={styles.suggestionProductCard}>
      <View style={styles.matrixImageFrame}>
        <Image source={{ uri: item.img }} style={styles.matrixProductAsset} />
      </View>
      <Text style={styles.matrixCardTitle} numberOfLines={2}>{item.name}</Text>
      <View style={styles.pricingStructureContainerRow}>
        <Text style={styles.activePriceValueText}>Rs {item.price}</Text>
        <TouchableOpacity style={styles.nativeCirclePlusButton} onPress={() => updateQuantity(item, 1)}>
          <MaterialCommunityIcons name="plus" size={20} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
      <View style={styles.premiumHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconActionBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitleText}>My Cart</Text>
        {cartItems.length > 0 && (
          <View style={styles.cartCountBadge}>
            <Text style={styles.cartCountText}>{cartItems.length}</Text>
          </View>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainScrollBody}>

        {/* You might also like */}
        <Text style={styles.sectionHeadingTitle}>You Might Also Like</Text>
        <FlatList
          horizontal showsHorizontalScrollIndicator={false}
          data={SUGGESTED} renderItem={renderSuggestion}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingRight: 16 }}
          style={{ marginBottom: 22 }}
        />

        {/* Cart Items */}
        <Text style={styles.sectionHeadingTitle}>Your Cart</Text>
        {cartItems.length === 0 ? (
          <View style={styles.emptyCartMessageBlock}>
            <MaterialCommunityIcons name="cart-outline" size={64} color="#CCC" />
            <Text style={styles.emptyCartMessageText}>Your cart is empty</Text>
            <TouchableOpacity onPress={() => router.replace('/(tabs)')} style={styles.shopNowBtn}>
              <Text style={styles.shopNowText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.vendorContainerBlock}>
            <View style={styles.vendorHeaderRow}>
              <Text style={styles.vendorNameTitle}>Groshop Express</Text>
              <View style={styles.deliveryETABadgeStatic}>
                <MaterialCommunityIcons name="truck-fast-outline" size={14} color="#fff" />
                <Text style={styles.deliveryETABadgeTextStatic}>25–35 min</Text>
              </View>
            </View>
            <FlatList
              data={cartItems} renderItem={renderCartItem}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
              contentContainerStyle={{ padding: 8, paddingBottom: 16 }}
            />
          </View>
        )}
      </ScrollView>

      {/* Checkout Footer */}
      {cartItems.length > 0 && (
        <View style={styles.checkoutFooterWrapperPanel}>
          {remainingForFreeDelivery > 0 ? (
            <View style={styles.deliveryStatusRowMessage}>
              <MaterialCommunityIcons name="progress-clock" size={18} color="#FFCE00" />
              <Text style={styles.deliveryStatusLabelSubtext}>
                Rs {remainingForFreeDelivery} more for <Text style={{ fontWeight: '900' }}>FREE DELIVERY!</Text>
              </Text>
            </View>
          ) : (
            <View style={styles.deliveryStatusRowMessage}>
              <MaterialCommunityIcons name="check-circle" size={18} color="#2ECC71" />
              <Text style={[styles.deliveryStatusLabelSubtext, { color: '#2ECC71' }]}>You qualify for Free Delivery! 🎉</Text>
            </View>
          )}
          <TouchableOpacity style={styles.proceedCheckoutMainBtn} onPress={() => setScreen('checkout')} activeOpacity={0.9}>
            <Text style={styles.proceedCheckoutLabelTitle}>Proceed to Checkout</Text>
            <Text style={styles.checkoutTotalSumText}>Rs {totalPrice}</Text>
          </TouchableOpacity>
          <Text style={styles.termsAndConditionsTextBlock}>
            By proceeding you agree to our <Text style={styles.clickableTandCLabelText}>Terms & Conditions</Text>
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9F9' },
  premiumHeader: {
    backgroundColor: '#FFCE00', paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
    paddingBottom: 16, flexDirection: 'row', alignItems: 'center',
  },
  iconActionBtn: { width: 35, height: 40, justifyContent: 'center' },
  headerTitleText: { fontSize: 20, fontWeight: '900', color: '#000', flex: 1, textAlign: 'center' },
  cartCountBadge: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  cartCountText: { fontSize: 13, fontWeight: '900', color: '#FFCE00' },
  mainScrollBody: { padding: 16, paddingBottom: Platform.OS === 'ios' ? 280 : 260 },
  sectionHeadingTitle: { fontSize: 19, fontWeight: '900', color: '#000', marginBottom: 14, marginTop: 10 },

  suggestionProductCard: { width: (width - 48) / 2.1, backgroundColor: '#FFF', borderRadius: 16, padding: 12, marginRight: 12, borderWidth: 1, borderColor: '#EAEAEA' },
  matrixImageFrame: { width: '100%', height: 90, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  matrixProductAsset: { width: '85%', height: '85%', resizeMode: 'contain' },
  matrixCardTitle: { fontSize: 13, fontWeight: '800', color: '#000', lineHeight: 16, marginBottom: 8 },
  pricingStructureContainerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activePriceValueText: { fontSize: 15, fontWeight: '900', color: '#000' },
  nativeCirclePlusButton: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFCE00', justifyContent: 'center', alignItems: 'center' },

  vendorContainerBlock: { backgroundColor: '#FFF', borderRadius: 16, borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 20 },
  vendorHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderColor: '#F2F3F4' },
  vendorNameTitle: { fontSize: 16, fontWeight: '900', color: '#000' },
  deliveryETABadgeStatic: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#2ECC71', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  deliveryETABadgeTextStatic: { fontSize: 11, color: '#fff', fontWeight: '800' },

  cartItemCard: { flexDirection: 'row', backgroundColor: '#FFF', paddingVertical: 12, paddingHorizontal: 8, borderRadius: 16, borderBottomWidth: 1, borderColor: '#F2F3F4', alignItems: 'center' },
  itemImage: { width: 70, height: 70, resizeMode: 'contain', marginRight: 12 },
  itemDetails: { flex: 1, paddingRight: 6 },
  itemName: { fontSize: 14, fontWeight: '800', color: '#2C3E50', lineHeight: 18, marginBottom: 4 },
  itemPrice: { fontSize: 16, fontWeight: '900', color: '#000' },
  cartActionsBlock: { width: 100, alignItems: 'center', gap: 8 },
  deleteIconBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#FDEDEC', justifyContent: 'center', alignItems: 'center' },
  expandedQuantityCounterCapsule: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFCE00', borderRadius: 20, paddingHorizontal: 4, paddingVertical: 4, width: '100%', justifyContent: 'space-between' },
  counterMathActionBtn: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  counterValueDisplayNumber: { fontSize: 13, fontWeight: '900', color: '#000' },

  emptyCartMessageBlock: { alignItems: 'center', justifyContent: 'center', padding: 60, gap: 16 },
  emptyCartMessageText: { fontSize: 16, fontWeight: '700', color: '#95A5A6' },
  shopNowBtn: { backgroundColor: '#FFCE00', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 14 },
  shopNowText: { fontSize: 15, fontWeight: '900', color: '#000' },

  checkoutFooterWrapperPanel: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 16, paddingTop: 14, paddingBottom: Platform.OS === 'ios' ? 100 : 80, shadowColor: '#000', shadowOffset: { width: 0, height: -6 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 15, zIndex: 999 },
  deliveryStatusRowMessage: { flexDirection: 'row', alignItems: 'center', gap: 6, borderBottomWidth: 0.5, borderColor: '#EAEAEA', paddingBottom: 8, marginBottom: 12 },
  deliveryStatusLabelSubtext: { fontSize: 12, color: '#333', fontWeight: '600' },
  proceedCheckoutMainBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFCE00', borderRadius: 16, height: 55, paddingHorizontal: 16 },
  proceedCheckoutLabelTitle: { fontSize: 16, fontWeight: '900', color: '#000' },
  checkoutTotalSumText: { fontSize: 16, fontWeight: '900', color: '#000' },
  termsAndConditionsTextBlock: { fontSize: 11, color: '#888', textAlign: 'center', marginTop: 10 },
  clickableTandCLabelText: { color: '#000', fontWeight: '800' },

  // Checkout screen styles
  addressCard: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 16, padding: 14, gap: 12, alignItems: 'center', borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 20 },
  addressIconWrap: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center' },
  addressName: { fontSize: 14, fontWeight: '900', color: '#000' },
  addressText: { fontSize: 12, color: '#666', marginTop: 2 },

  orderItemsCard: { backgroundColor: '#FFF', borderRadius: 16, borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 20, overflow: 'hidden' },
  checkoutItemRow: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 },
  checkoutItemImg: { width: 50, height: 50, resizeMode: 'contain', borderRadius: 8, backgroundColor: '#F8F9F9' },
  checkoutItemName: { fontSize: 13, fontWeight: '700', color: '#000' },
  checkoutItemQty: { fontSize: 12, color: '#888', marginTop: 2 },
  checkoutItemPrice: { fontSize: 14, fontWeight: '900', color: '#000' },

  paymentCard: { backgroundColor: '#FFF', borderRadius: 16, borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 20, overflow: 'hidden' },
  paymentRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12, borderBottomWidth: 1, borderColor: '#F2F3F4' },
  paymentRowSelected: { backgroundColor: '#FFF9E6' },
  paymentLabel: { flex: 1, fontSize: 14, fontWeight: '700', color: '#555' },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#CCC', justifyContent: 'center', alignItems: 'center' },
  radioOuterActive: { borderColor: '#FFCE00' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FFCE00' },

  priceCard: { backgroundColor: '#FFF', borderRadius: 16, borderWidth: 1, borderColor: '#EAEAEA', padding: 16, marginBottom: 20 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#F2F3F4' },
  priceLabel: { fontSize: 14, color: '#666', fontWeight: '600' },
  priceValue: { fontSize: 14, fontWeight: '800', color: '#000' },
  priceTotalRow: { borderBottomWidth: 0, paddingTop: 12, marginTop: 4 },
  priceTotalLabel: { fontSize: 16, fontWeight: '900', color: '#000' },
  priceTotalValue: { fontSize: 16, fontWeight: '900', color: '#000' },

  // Success screen
  successContainer: { flex: 1, backgroundColor: '#F8F9F9', justifyContent: 'center', alignItems: 'center', padding: 24 },
  successCard: { backgroundColor: '#FFF', borderRadius: 24, padding: 28, width: '100%', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 8 },
  successIconRing: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#2ECC71', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  successTitle: { fontSize: 26, fontWeight: '900', color: '#000', marginBottom: 8 },
  successSubtitle: { fontSize: 14, color: '#666', fontWeight: '600', marginBottom: 24, textAlign: 'center' },
  orderSummaryBox: { width: '100%', backgroundColor: '#F8F9F9', borderRadius: 14, padding: 14, marginBottom: 16 },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#EAEAEA' },
  orderRowLast: { borderBottomWidth: 0 },
  orderRowLabel: { fontSize: 14, color: '#666', fontWeight: '600' },
  orderRowValue: { fontSize: 14, fontWeight: '800', color: '#000' },
  trackingBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#FFF9E6', borderRadius: 12, padding: 12, width: '100%', marginBottom: 24 },
  trackingText: { flex: 1, fontSize: 13, color: '#555', fontWeight: '600', lineHeight: 18 },
  continueBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFCE00', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 28 },
  continueBtnText: { fontSize: 16, fontWeight: '900', color: '#000' },
});
