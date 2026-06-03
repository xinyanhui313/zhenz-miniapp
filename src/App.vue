<script>
export default {
  onLaunch() {
    const user = uni.getStorageSync('userInfo') || {};
    if (!user.openid) {
      user.openid = 'guest_' + Date.now();
      uni.setStorageSync('userInfo', user);
    }
  },
};
</script>

<style lang="scss">
@import './uni.scss';
@import './styles/common.scss';

page {
  background-color: $bg-page;
  font-size: 28rpx;
  color: $text-primary;
  line-height: 1.5;
}

button::after {
  border: none;
}
</style>
